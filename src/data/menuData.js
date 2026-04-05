import { 
  CLASSIC_COFFEES, 
	SPECIALTY_COFFEES, 
	OTHER_DRINKS
} from "../constants/constants";

export const MENU_MAP = {
	"classic coffees": CLASSIC_COFFEES, 
	"specialty coffees": SPECIALTY_COFFEES, 
	"other drinks": OTHER_DRINKS
};

export const MENU_ICON = {
	"classic coffees": "/Carousel/other.png",
	"specialty coffees":  "/Carousel/classic.png", 
	"other drinks":  "/Carousel/specialty.png",
};

export const ALL_DRINKS = [
  ...CLASSIC_COFFEES,
  ...SPECIALTY_COFFEES,
  ...OTHER_DRINKS,
];