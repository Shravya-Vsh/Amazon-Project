import {Product, Clothing, Appliance} from '../../data/products.js';

describe('test suite: Product', () => {
  
  it('checks if all the properties and methods are correct', () => {
    const productDetails = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/cotton-socks.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87
      },
      priceCents: 1090
    };
    
    const product = new Product(productDetails);
    
    expect(product.id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(product.image).toEqual('images/cotton-socks.jpg');
    expect(product.name).toEqual('Black and Gray Athletic Cotton Socks - 6 Pairs');
    expect(product.rating).toEqual({
      stars: 4.5,
      count: 87
    });
    expect(product.priceCents).toEqual(1090);
    expect(product.getStarsUrl()).toEqual('images/rating-45.png');
    expect(product.getPrice()).toEqual(`$${(product.priceCents / 100).toFixed(2)}`);
    expect(product.extraInfo()).toEqual('');
  });
});

describe('test suite: Clothing', () => {
  it('displays the sizeChartLink', () => {
    const productDetails = {
      id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
      image: "images/cotton-tshirt.jpg",
      name: "Adults Plain Cotton T-Shirt - 2 Pack",
      rating: {
        stars: 4.5,
        count: 56
      },
      priceCents: 799,
      keywords: [
        "tshirts",
        "apparel",
        "mens"
      ],
      type: "clothing",
      sizeChartLink: "images/clothing-size-chart.png"
    };
    
    const clothing = new Clothing(productDetails);
    
    expect(clothing.sizeChartLink).toEqual(productDetails.sizeChartLink);
    expect(clothing.extraInfo()).toEqual(`
    <a href="${clothing.sizeChartLink}" target="_blank">
      Size chart
    </a>
    `);
    expect(clothing.extraInfo()).toContain('Size chart');
  });
});

describe('test suite: Appliance', () => {
  it('displays the warrantyLink and instructionsLink', () => {
    const productDetails = {
      id: "54e0eccd-8f36-462b-b68a-8182611d9add",
      image: "images/toaster.jpg",
      name: "2 Slot Toaster - Black",
      rating: {
        stars: 5,
        count: 2197
      },
      priceCents: 1899,
      keywords: [
        "toaster",
        "kitchen",
        "appliances"
      ],
      type: "appliance",
      instructionsLink: 'images/appliance-instructions.png',
      warrantyLink: 'images/appliance-warranty.png'
    };
    
    const appliance = new Appliance(productDetails);
    
    expect(appliance.instructionsLink).toEqual(productDetails.instructionsLink);
    expect(appliance.warrantyLink).toEqual(productDetails.warrantyLink);
    expect(appliance.extraInfo()).toEqual(`
    <a href="${appliance.instructionsLink}" target="_blank">
      Instructions Link
    </a>
    <a href="${appliance.warrantyLink}" target="_blank">
      Warranty Link
    </a>
    `);
  });
});