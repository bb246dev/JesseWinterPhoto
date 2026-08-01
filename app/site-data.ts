export const site = {
  name: "Cayuga House",
  url: "https://www.cayugahouse.com",
  description:
    "A downtown Ithaca vacation rental with two private three-bedroom townhouses in Fall Creek, minutes from the Commons, Cayuga Lake, Cornell, and Ithaca College.",
  address: {
    street: "704 North Cayuga Street",
    locality: "Ithaca",
    region: "NY",
    postalCode: "14850",
    country: "United States",
  },
  phone: "607-227-8825",
  managementPhone: "415 730 2348",
  email: "theresalynn_59@yahoo.com",
};

export const navItems = [
  { href: "/townhouse-704", label: "Townhouse 704" },
  { href: "/townhouse-706", label: "Townhouse 706" },
  { href: "/attractions", label: "Attractions" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact-us", label: "Contact Us" },
];

export type Photo = readonly [src: string, alt: string];

export const images = {
  logo: "/assets/02-cayuga-logo-redgold-trans-01.png",
  hero: "/assets/04-cayuga-house.jpg",
  porch: "/assets/45-porch.jpg",
  livingRoom: "/assets/46-jwp-cayugahouse-livingroomupdate-032423-8102.jpg",
  cafe: "/assets/47-cafe-ithaca-cayuga-house.jpg",
  contact: "/assets/58-jwp-cayugahouse-8037.jpg",
  welcome: "/assets/43-jwp-cayugahouse-8059.jpg",
  map: "/assets/44-unnamed-5.jpg",
  lake: "/assets/48-jwp-cayugahouse-1008708.jpg",
  gorge: "/assets/55-ithaca-gorge-cayuga-house.jpg",
  harvestMoon: "/assets/59-jwp-harvestmoon-lake-4446.jpg",
};

export const gallery704: Photo[] = [
  ["/assets/05-jwp-cayugahouse2021-4243.jpg", "Townhouse 704 bedroom with warm wood furniture and natural light."],
  ["/assets/06-jwp-cayugahouse2021-4537.jpg", "Townhouse 704 bedroom with colorful linens and vintage details."],
  ["/assets/07-cayugahouse-2021-4638.jpg", "Comfortable living room at Cayuga House with patterned rug and seating."],
  ["/assets/08-jwp-cayugahouse2021-4584.jpg", "Guest bedroom with a neatly made bed and art on the walls."],
  ["/assets/09-jwp-cayugahouse-7831.jpg", "Cayuga House dining room with a long table and bright windows."],
  ["/assets/10-jwp-cayugahouse-7836.jpg", "Kitchen and dining area with stainless steel appliances."],
  ["/assets/11-jwp-cayugahouse2021-4710.jpg", "Cozy sitting room with books, records, and vintage decor."],
  ["/assets/12-jwp-cayugahouse2021-4752.jpg", "Bedroom with a large bed, white walls, and natural textures."],
  ["/assets/13-jwp-cayugahouse2021-4685.jpg", "Cayuga House bathroom with bathtub and bright tile."],
  ["/assets/14-jwp-cayugahouse2021-4266.jpg", "Guest room with a wooden bed frame and patterned textiles."],
  ["/assets/15-jwp-cayugahouse2021-4296-walter.jpg", "Desk and bedroom corner suited for reading or remote work."],
  ["/assets/16-jwp-704-n-cayugast-4852.jpg", "Exterior of the Cayuga House townhouse on North Cayuga Street."],
  ["/assets/17-jwp-704-n-cayugast-4891.jpg", "Backyard deck and fenced outdoor space at Townhouse 704."],
  ["/assets/18-jwp-cayugahouse-8424.jpg", "Sunlit dining area with historic character and houseplants."],
  ["/assets/19-jwp-cayugahouse2021-4769.jpg", "Cayuga House bedroom with layered bedding and framed art."],
  ["/assets/20-jwp-cayugahouse2021-4929.jpg", "Bright bedroom corner with a dresser and window light."],
  ["/assets/21-angn0453.jpg", "Outdoor Cayuga House seating area surrounded by greenery."],
  ["/assets/22-jwp-cayugahouse-8059.jpg", "Cayuga House front porch and entry in Ithaca."],
];

export const gallery706: Photo[] = [
  ["/assets/25-cayugahouse-706-finals-051525-5051.jpg", "Townhouse 706 living room with a sofa, record player, and warm decor."],
  ["/assets/26-cayugahouse-706-finals-051525-5383.jpg", "Townhouse 706 bedroom with colorful textiles and artwork."],
  ["/assets/27-cayugahouse-706-finals-051525-5300.jpg", "Townhouse 706 kitchen with dining table and open shelving."],
  ["/assets/28-cayugahouse-706-finals-051525-5077.jpg", "Townhouse 706 sitting area with vintage furnishings."],
  ["/assets/29-cayugahouse-706-finals-051525-5155.jpg", "Townhouse 706 dining and living area with wood floors."],
  ["/assets/30-cayugahouse-706-finals-051525-5099.jpg", "Townhouse 706 reading corner with shelves and seating."],
  ["/assets/31-cayugahouse-706-finals-051525-5139.jpg", "Townhouse 706 bedroom with soft light and colorful bedding."],
  ["/assets/32-cayugahouse-706-finals-051525-4888.jpg", "Townhouse 706 exterior and porch details."],
  ["/assets/33-cayugahouse-706-finals-051525-4882.jpg", "Townhouse 706 entryway and front steps."],
  ["/assets/34-cayugahouse-706-finals-051525-4865.jpg", "Townhouse 706 exterior view from North Cayuga Street."],
  ["/assets/35-cayugahouse-706-finals-051525-4873.jpg", "Townhouse 706 porch with welcoming details."],
  ["/assets/36-cayugahouse-706-finals-051525-4895.jpg", "Townhouse 706 hallway with vintage artwork."],
  ["/assets/37-cayugahouse-706-finals-051525-4906.jpg", "Townhouse 706 living area with sofa and plants."],
  ["/assets/38-cayugahouse-706-finals-051525-5396.jpg", "Townhouse 706 bedroom with windows and patterned rug."],
  ["/assets/39-cayugahouse-706-finals-051525-5228.jpg", "Townhouse 706 bathroom with bright fixtures."],
  ["/assets/40-cayugahouse-706-finals-051525-5235.jpg", "Townhouse 706 office or flex bedroom with desk."],
  ["/assets/41-cayugahouse-706-finals-051525-5331.jpg", "Townhouse 706 bedroom with smart TV and warm lighting."],
  ["/assets/42-cayugahouse-706-finals-051525-5359.jpg", "Townhouse 706 bedroom with a large bed and artwork."],
];

export const amenities704 = [
  "Entry sitting room equipped with a vintage stereo, auxiliary plugin, and vinyl record player.",
  "Living room with two couches, wood stove, Apple TV with HBO Now, Amazon Prime, Netflix, and free Wi-Fi.",
  "Sleek eat-in kitchen with a large dining table, stainless steel appliances, dishwasher, microwave, toaster, coffee maker, and stand mixer.",
  "Master bedroom with large closet, shelves, and dresser. Two guest bedrooms include closet, shelves, and dresser storage. All linens provided.",
  "Bathroom with full bathtub and hand-held shower head.",
  "Multipurpose sun room with half bath that can be used as an extra bedroom.",
];

export const propertyAmenities = [
  "Large gas grill.",
  "Outdoor dining table and chairs.",
  "Free parking on premises.",
  "Walking distance to the Commons, a four-block pedestrian-only shopping area with over 100 unique shops and restaurants.",
];

export const reviews = [
  ["Brendan", "The place was cool and fun, located 10 or so minutes on foot from downtown. Accurately described with a cool small backyard. Pretty good record collection and player. Had a great early fall stay in Ithaca!"],
  ["Steven", "Thanks for a wonderful weekend for our family. Your place was as pictured and described. Had everything we needed. Thank you!"],
  ["Krissy", "We had a great stay here! The hosts were communicative and accommodating to our groups needs. The house is located right near the Ithaca Commons and close to the Cornell campus as well. We were able to walk/drive everywhere very easily. The home itself is super cozy and comfy. We can't wait for our next trip back!!"],
  ["Margaret", "The location is perfect for easy access to Cornell. Also close the Gimme Coffee. The host was incredibly responsive and accommodating!"],
  ["Kathleen", "Jesse's place was perfect for our family of 8. We were in town for our daughter's white coat ceremony. The house is very unique and very Ithaca! We walked down town and to the farmer's market. The space was perfect for our big time!"],
  ["G. Andrew", "Staying in the Cayuga House worked out great for my family and some friends we were traveling with. Four bedrooms, a cozy living room and a good kitchen were all excellent and the location was in walking distance to all of Ithaca."],
  ["Devon", "Great communication from start to finish. The residence was as described, with no missing amenities. House was in proper condition upon arrival with accurate instructions."],
  ["Ana", "Everything was perfect. The house is big and cozy, well-equipped and close to the city center. We had a wonderful time, and the host is excellent, kind and caring. Thank you for everything."],
  ["Helen", "This house is cozy and warm. The kitchen is well-stocked, and the beds are super comfortable. Location extremely convenient. We had a great stay!"],
  ["Anoush", "Thank you for hosting! The house came equipped with everything we needed to cook and relax while in town for college move-in. We enjoyed walking along the Cascadilla Creek and to Gimme! Coffee, GreenStar Coop, Rashida Sawyer Bakery, and Envious Bags."],
  ["Kathy", "We had a wonderful stay! The house was exactly as presented on the website. The host was very easy to get a hold of and even granted us early check-in because we were traveling with a toddler."],
  ["Elizabeth", "Amazing spot! Stayed here for college visits with my kiddo. Super walkable area with a coffee shop right down the road. Beautiful house and backyard, made me wish we had time to do more relaxing at the house."],
  ["Paul", "We had a great couple of days at Cayuga House. The bedrooms were comfortable, the kitchen was well-equipped and good-sized, there were places you could put down a computer to work, and the living room with the woodstove was cozy."],
  ["Judy", "Jesse is one of the most helpful, communicative, detail oriented and responsive hosts that I have ever worked with. The house is old but well maintained, nicely appointed, comfortably furnished and charmingly decorated."],
  ["Catalina", "We had a wonderful stay at this charming house. The home perfectly blends historic charm with cozy comforts, creating a warm and inviting atmosphere. The location is ideal, close to Cornell and Collegetown, and it is also pet-friendly!"],
  ["Vicky", "Very warm decor in a great location! Would definitely return!"],
  ["Nina", "It was a straight walk into downtown, close to great restaurants and bars and close to the theater. It was a quick drive, or bike ride, to the Farmer's Market. The space had everything we needed and was comfortable."],
  ["Keith", "Host and owner are super knowledgeable about the area and quick to respond to questions. I found them to be two of the most accommodating folks I have ever rented from."],
  ["Tara", "This house is the perfect combination of characterful and clean. It felt like a house that could tell stories and made us instantly comfortable."],
  ["Kieran", "Home away from home. Excellent communication from the host. Very homely feel. Very convenient location. The place was clean and tidy, and had everything. We had a very enjoyable stay."],
  ["Lisa", "Location is very easy walking distance to everything. Also was great to have a driveway, street parking in Ithaca can be tricky so it was great to not have to worry about that!"],
  ["Minka", "As a family, we really enjoyed Cayuga house: the bedrooms were great, all in different colors and different feel. The house has lived a lot of lovely family memories, you can feel that."],
  ["Anna", "Cayuga house is a very warm and inviting place to stay. Everything about the house was accurate. We had a wonderful visit and look forward to staying again."],
  ["Gerard", "I wanted to know the Ithaca area and staying downtown was ideal. The location was perfect and near restaurants, supermarkets, bakeries, coffee shops. It was also very peaceful."],
  ["Andrea", "We had a great stay. Host was super nice and accommodating. It was very conveniently located for our plans. Loved all the different artwork."],
  ["Laura", "We enjoyed our stay. Perfect location for walking around town. The host was quick to respond, and the house had everything we needed and more! Loved the book collection and the record player."],
];
