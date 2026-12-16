# Keys

A listing site for a house. Visitors turn a brass key to open the real front door and walk inside, drag the sun from afternoon to blue hour, scroll room by room, hover a floor plan that draws itself, work out the monthly cost and book a viewing that issues a guest key card.

## Open it
Double-click `index.html`. No build step, no libraries. Keep the `img/` folder next to it.

## Make it yours
Find the block marked "everything you need to change is in this block".

| Setting | What it changes |
|---|---|
| `name`, `kicker`, `agency`, `email` | House name, hero label, agency, contact |
| `price`, `currency` | Asking price (also used by the calculator) |
| `rooms` | The walk-through: room name, photo, area and one line each |

The floor plan rooms are in the `R` list in the script (x, y, width, height, name, area, photo).

## The door
The opening cuts the door leaf out of `img/door.webp`. If you use your own door photo, take it straight on and set the door's rectangle in photo pixels in `D = { l, t, r, b }`.

## The images
Made with Google Flow: door, day, night (the day photo relit at blue hour from the same angle), living, living2, kitchen, kitchen2, bedroom, bedroom2, pool, pool2, cliff (WebP in `img/`). Replace them with your own photos using the same names.
