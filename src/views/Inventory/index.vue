<script lang="ts" setup>
    import { ref } from 'vue';
    import type { IItem, IDraggableItem } from './interfaces';
    import Slot from './components/slot.vue';

    const pool = ref<IItem[]>([
        {
            sqlId: 1,
            itemId: 1,
            slot: 1
        }
    ])
    const draggableItem = ref<IDraggableItem | null>(null);

    const cursorPosition = ref<{ x: number; y: number; }>({
        x: 0, 
        y: 0
    })

    function getItemSlot(slotId: number): IItem | null {
        const item = pool.value.find(x => x.slot === slotId);
        return item || null;
    } 

    function updateSlot(startSlot: number, newSlot: number) {
        const item = getItemSlot(startSlot);
        if (!item) return;
        
        item.slot = newSlot;
        console.log('inventory.change-slot', item.sqlId, newSlot);
        
    }

    function onMouseMove(e: MouseEvent) {
        cursorPosition.value = {
            x: e.clientX,
            y: e.clientY
        }
    }

    function onMouseDown(e: MouseEvent, slot: number) {
        const item = getItemSlot(slot);
        if (!item) return;

        draggableItem.value = {
            startSlot: item.slot,
            itemData: item
        }
    }

    function onMouseUp(e: MouseEvent, slot?: number) {
        if (!draggableItem.value) return;

        if (slot) {
            const checkFree = getItemSlot(slot);
            if (checkFree) {
                console.log('Слот занят.');
                return;
            }
            
            updateSlot(draggableItem.value.startSlot, slot);
        }

        draggableItem.value = null;
    }

</script>

<template>
    <div class="inventory" @mousemove="onMouseMove" @mouseup="onMouseUp">
        <Slot 
            :style="`left:${cursorPosition.x}px;top:${cursorPosition.y}px;z-index: 3000;`"
            v-if="draggableItem != null"
            :item="getItemSlot(draggableItem.startSlot)" 
            :isDraggable="true"
        />

        <div class="inventory-container">
            <Slot 
                v-for="(slot, index) in 32"
                :item="getItemSlot(index + 1)" 
                :isDragSlot="draggableItem?.startSlot == index + 1"
                @mouseup="onMouseUp($event, index + 1)"
                @mousedown="onMouseDown($event, index + 1)"
            />
        </div>
    </div>
</template>

<style src="./style.scss" />