export class Car {
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;
  
  constructor(brand, model) {
    this.#brand = brand;
    this.#model = model;
  }
  
  displayInfo() {
    console.log(`Brand: ${this.#brand} ,Model: ${this.#model}, Speed: ${this.speed} km/h, Trunk: ${this.isTrunkOpen}`);
  }
  
  go() {
    if (this.speed + 5 <= 200 && this.isTrunkOpen === false) {
      this.speed += 5;
    }
  }
  
  brake() {
    if (this.speed - 5 >= 0) {
      this.speed -= 5;
    }
  }
  
  openTrunk() {
    if (this.speed === 0) {
      this.isTrunkOpen = true;
    }
  }
  
  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

export class RaceCar extends Car{
  acceleration;
  isTrunkOpen;
  
  openTrunk() {
    return
  }
  
  closeTrunk() {
    return;
  }
  
  go() {
    if (this.speed + this.acceleration <= 300) {
      this.speed += this.acceleration;
    }
  }
  
  constructor(brand, model, acceleration) {
    super(brand, model);
    this.acceleration = acceleration;
  }
}