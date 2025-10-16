import { expect } from 'chai';
import { Item, GildedRose } from '../app/gilded-rose';

describe('Gilded Rose basic rules', function () {
  it('decrements sellIn and quality for a normal item', function () {
    const items = [new Item('Normal', 10, 20)];
    const gilded = new GildedRose(items);

    gilded.updateQuality();

    expect(items[0].sellIn).to.equal(9);
    expect(items[0].quality).to.equal(19);
  });

  it('does not decrease quality below 0', function () {
    const items = [new Item('Normal', 5, 0)];
    const gilded = new GildedRose(items);

    gilded.updateQuality();

    expect(items[0].quality).to.equal(0);
  });

  it('aged brie increases in quality', function () {
    const items = [new Item('Aged Brie', 2, 0)];
    const gilded = new GildedRose(items);

    gilded.updateQuality();

    expect(items[0].quality).to.equal(1);
  });

  it('sulfuras never changes', function () {
    const items = [new Item('Sulfuras, Hand of Ragnaros', 0, 80)];
    const gilded = new GildedRose(items);

    gilded.updateQuality();

    expect(items[0].sellIn).to.equal(0);
    expect(items[0].quality).to.equal(80);
  });

  it('backstage passes increase and drop to 0 after concert', function () {
    const items = [new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20)];
    const gilded = new GildedRose(items);

    gilded.updateQuality();
    expect(items[0].quality).to.equal(21);

    // move to 10 days left
    items[0].sellIn = 10;
    gilded.updateQuality();
    expect(items[0].quality).to.be.at.least(23); // +2 or more depending on previous state

    // after concert
    items[0].sellIn = 0;
    gilded.updateQuality();
    expect(items[0].quality).to.equal(0);
  });

  it('conjured items degrade twice as fast', function () {
    const items = [new Item('Conjured', 3, 6)];
    const gilded = new GildedRose(items);

    gilded.updateQuality();
    expect(items[0].quality).to.equal(4);

    // after sell date
    items[0].sellIn = -1;
    gilded.updateQuality();
    expect(items[0].quality).to.equal(0);
  });
});
