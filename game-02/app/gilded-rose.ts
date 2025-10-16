// Clase que representa un item en el inventario
export class Item {
  name: string; // Nombre del Item
  sellIn: number; // Dias restantes para vender el item
  quality: number; // Calidad del item (0-50, excepto Sulfuras que es 80)

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

// Clase principal que maneja la lógica de actualización del inventario
export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  // Actualiza la calidad de un item específico según su tipo
  private updateItemQuality(item: Item) {
    // Sulfuras es un item legendario que no cambia
    if (item.name === 'Sulfuras, Hand of Ragnaros') return;

    // Reducir días restantes para todos los items excepto Sulfuras
    item.sellIn--;

    // Aplicar reglas específicas según el tipo de item
    switch (item.name) {
      case 'Aged Brie':
        this.updateAgedBrie(item);
        break;
      case 'Backstage passes to a TAFKAL80ETC concert':
        this.updateBackstagePasses(item);
        break;
      case 'Conjured':
        this.updateConjured(item);
        break;
      default:
        this.updateNormalItem(item);
        break;
    }
  }

  // Actualiza la calidad del Brie Añejo
  private updateAgedBrie(item: Item) {
    if (item.quality < 50) {
      item.quality++;
      // Aumenta dos veces más rápido después de caducar
      if (item.sellIn < 0 && item.quality < 50) {
        item.quality++;
      }
    }
  }

  /*
    Actualiza la calidad de los Pases de Backstage
    Aumenta en calidad mientras se acerca la fecha del concierto:
    - Normal: +1
    - 10 días o menos: +2
    - 5 días o menos: +3
    - Después del concierto: 0
  */
  private updateBackstagePasses(item: Item) {
    // Después del concierto, calidad cae a 0
    if (item.sellIn < 0) {
      item.quality = 0;
      return;
    }

    if (item.quality < 50) {
      // Aumento base
      item.quality++;
      // Aumenta en 2 cuando quedan 10 días o menos
      if (item.sellIn < 10 && item.quality < 50) {
        item.quality++;
      }
      // Aumenta en 3 cuando quedan 5 días o menos
      if (item.sellIn < 5 && item.quality < 50) {
        item.quality++;
      }
    }
  }

  /*
    Actualiza la calidad de items Conjurados
    La calidad se degrada al doble de velocidad que los items normales
  */
  private updateConjured(item: Item) {
    // Degrada 2 veces más rápido (2 normalmente, 4 después de caducar)
    const degradeAmount = item.sellIn < 0 ? 4 : 2;
    item.quality = Math.max(0, item.quality - degradeAmount);
  }

  /*
    Actualiza la calidad de items normales
    La calidad se degrada 1 por día, 2 después de caducar
  */
  private updateNormalItem(item: Item) {
    const degradeAmount = item.sellIn < 0 ? 2 : 1;
    item.quality = Math.max(0, item.quality - degradeAmount);
  }

  // Método principal que actualiza la calidad de todos los items
  updateQuality() {
    for (const item of this.items) {
      this.updateItemQuality(item);
    }
    return this.items;
  }
}
