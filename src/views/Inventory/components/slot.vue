<script lang="ts" setup>
    import type { PropType } from 'vue';
    import type { IItem } from '../interfaces/item.interface';

    const props = defineProps({
        item: {
            type: Object as PropType<IItem | null>,
            default: null
        },
        isDraggable: {
            type: Boolean,
            default: false
        },
        isDragSlot: {
            type: Boolean,
            default: false
        }
    })
</script>

<template>
    <div class="slot" :class="{ 'dragging': isDraggable, 'isSlotDrag': isDragSlot }">
        <div class="slot-content" v-if="item != null">
            {{ item.itemId }}
        </div>
    </div>
</template>

<style lang="scss">
    .slot {
        position: relative;
        width: 6vh;
        height: 6vh;

        background: red;
        
        .slot-content {
            width: 6vh;
            height: 6vh;

            align-items: center;
            display: flex;
            justify-content: center;

            background: grey;
            cursor: pointer;
        }

        &.dragging {
            position: fixed;

            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);

            pointer-events: none;
            z-index: 3000;
        }

        &.isSlotDrag {
            opacity: .6;
        }
    }
</style>