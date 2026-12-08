# Website image mapping — 2026-12-08

This map records the images selected from `~/Shutter2000-Assets/download-2026-12-08` for the local website preview. The downloader's `manifests/inventory.csv` identifies each file's original URL and source page; `scanned-pages.csv` and `report.txt` record the crawl coverage and failures.

The source set reports 132 unique images downloaded, 11 duplicate image contents skipped, and 4 failed downloads. Source images were visually checked by section before selection. Selected files were copied to `public/images/site-integration/` as JPEGs using macOS `sips` (quality 82, longest edge limited to 1600 px). Original downloads were left untouched. Existing `next/image` components continue to render the media, with existing cover/contain behavior and responsive sizes.

## Selected images

| Website section | Selected source images | Destination / usage |
| --- | --- | --- |
| Home hero | `01-Home/01-image-1.png` | `home/hero.jpg` |
| Roller Doors | `02-Roller-Doors/02-image-1.jpg` through `02-image-8.jpg`; `02-image-1-2.jpg` through `02-image-4-2.jpg`; `02-image-1-3.jpg` through `02-image-4-3.jpg`; `02-image-1-4.jpg` through `02-image-4-4.jpg` | `products/roller-doors/`; galleries for coloured, wood-finished, polycarbonate, and high-speed doors. The first coloured image also fills the Home card. |
| Roller Shutters | `03-Roller-Shutters/03-image-1.jpg` through `03-image-3.jpg` | `products/roller-shutters/`; gallery and Home card. The downloaded set has no clear polycarbonate shutter photo, so that gallery item remains a labeled placeholder. |
| Gates | `04-Gates/04-image-1.jpg` through `04-image-24.jpg`, plus `04-image-1-2.jpg`, `04-image-1-3.jpg`, and `04-image-1-4.jpg` | `products/gates/`; wicket, barrier, swing, and sliding gate galleries. The first wicket gate photo fills the Home card. |
| Fire Resistant Shutters | `05-Fire-Resistant-Shutters/05-image-1.jpg` and `05-image-2.jpg`; `05-contact-us-fire-resistance-roller-shutters.jpg` | `products/fire-resistant-shutters/` and `headings/fire-resistant-shutters.jpg`; gallery, Home card, and product masthead. |
| Retractable Gates | `06-Retractable-Gates/06-image-1.jpg` and `06-image-2.jpg` | `products/retractable-gates/`; gallery and Home card. The same two files are reused in the Softlogic project gallery because the manifest identifies them as that project's photos. |
| Door Accessories | `08-Accessories/08-image-1.jpg` through `08-image-7.jpg` | `products/door-accessories/`; lock, latch, operating hardware, spring, and fitting galleries; the first image fills the Home card. |
| Smart Mobile Access | `02-Roller-Doors/02-contact-us-access-with-smart-mobile-app.jpg` | `headings/smart-mobile-access.jpg`; service masthead. The existing illustrative service image remains because the other downloaded smart-access image is a text-heavy promotional graphic. |
| Repair and Services | `09-Services/09-contact-us-repair-and-services-1.jpg`; `09-image-mobile-van.jpg` | `headings/door-repair-and-services.jpg` and `services/service-van.jpg`; service masthead and service gallery. |
| Door Branding | `07-Door-Branding/07-contact-us-door-branding.jpg`; `07-image-door-branding.jpg`; `07-image-branding-1.jpg` | `headings/door-branding.jpg` and `services/`; service masthead and two branding examples. |
| Projects | `10-Projects/10-image-one-galle-face.png`, `10-image-new-manning-market.png`, `10-image-cinnamon-life.png`, `10-image-commercial.png`, `10-image-residencial.png`, `10-image-softlogic.png`, `10-image-3.jpg`, and `10-image-project-2.jpg` | `projects/`; matching project covers, a second Cinnamon Life view, and two crops showing the completed exterior and interior shutters at Pitakotte. The Pitakotte crops exclude the source collage's promotional labels and contact details. The commercial image fills the Home featured-project card. |

**Total copied:** 78 optimized images: 1 home hero, 61 product photos, 4 matching masthead photos, 3 service gallery photos, and 9 project photos. Reusing the Softlogic photos does not create extra copies. One Galle Face has one matching project image in the download, so its gallery contains one photo rather than assigning an unrelated second image.

## Assets left out

- **About:** `11-About-Company/11-contact-us-about-us-header.jpg` depicts a house that does not read as a company workshop or local company photo. The existing About masthead remains.
- **Testimonials:** the downloaded portrait files are numbered but the manifest does not identify which person belongs to which existing quote. They are not assigned to testimonials.
- **Partners:** the downloaded numbered set mixes logo marks with location photographs. The existing named partner-logo strip remains consistent and identifiable.
- **Other project photos:** six of the seven `10-image-project-*` files are composite promotional cards with location/contact copy and no matching project records; they are not inserted into unrelated project cards. `10-image-project-2.jpg` matches the existing Pitakotte repair record and was cropped to exclude its promotional copy.
- The downloaded gate banner shows a garage door, the roller-shutter banner shows a residential window shade, the retractable-gate banner shows gate hardware, and the accessories banner shows a roller assembly. These banners were not used as page headings. Existing mastheads remain for those sections.
- The downloader report records four failed image downloads and a missing/404 home-slider page; none of those URLs are referenced by the project.

The files originate from pages on the public Shutter 2000 Plus website. Their use here is limited to this local modernization preview; company content, asset, licensing, and adoption review remain subject to the project approval gates.
