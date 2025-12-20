import type { IItem } from "./item.interface";

export interface IDraggableItem {
    startSlot: number;
    itemData: IItem;
}