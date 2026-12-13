// Slides: nextjs/first-nextjs-app.md ("Your First Next.js App")
// Slide "The app has ...": what constitutes a friend. Age -1 means "not set yet" (Steps 3 and 5).
export class Friend {
  id: number;
  name: string;
  age: number;

  public constructor(name: string) {
    this.id = Date.now();
    this.name = name;
    this.age = -1;
  }
}