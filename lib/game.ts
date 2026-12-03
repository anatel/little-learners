// The platform's model of a game, shared by the API and the pages.

// Where a game's item can go in the owl's room. The room picks the exact
// position from the order of the list.
export enum Placement {
  Floor = "floor",
  Shelf = "shelf",
  Wall = "wall",
}

export interface Game {
  id: string;
  /** Hebrew name. */
  name: string;
  /** Picture of the thing that stands for the game in the owl's room. */
  itemImageUrl: string;
  placement: Placement;
  /** Path of the game's page. */
  route: string;
}
