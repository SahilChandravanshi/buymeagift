export type GiftIconStyle = '3d' | '2d'

export interface GiftIconMeta {
  id: string
  label: string
  category: string
  keywords: string
}

export interface GiftIconCategory {
  id: string
  label: string
  icons: GiftIconMeta[]
}

export const DEFAULT_GIFT_ICON = 'gift-box'

export const GIFT_ICON_CATEGORIES: GiftIconCategory[] = [
  {
    id: 'gifts',
    label: 'Gifts & Presents',
    icons: [
      { id: 'ribbon-bow', label: 'Ribbon Bow', category: 'Gifts & Presents', keywords: 'ribbon bow token gift small pink tie' },
      { id: 'chocolate', label: 'Sweet Treat', category: 'Gifts & Presents', keywords: 'chocolate bar candy sweet treat dessert cocoa' },
      { id: 'cupcake', label: 'Cupcake', category: 'Gifts & Presents', keywords: 'cupcake muffin frosting cake celebration sweet' },
      { id: 'gift-box', label: 'Gift Box', category: 'Gifts & Presents', keywords: 'gift box present ribbon wrap birthday surprise' },
      { id: 'bouquet', label: 'Flower Bouquet', category: 'Gifts & Presents', keywords: 'flowers bouquet roses tulips floral bloom gift' },
      { id: 'crown', label: 'Royal Crown', category: 'Gifts & Presents', keywords: 'crown king queen royal vip gold jewel patron' },
    ],
  },
  {
    id: 'chai',
    label: 'Chai & Snacks',
    icons: [
      { id: 'cutting-chai', label: 'Cutting Chai', category: 'Chai & Snacks', keywords: 'cutting chai tea glass indian tapri kulhad' },
      { id: 'biscuit', label: 'Chai Biscuit', category: 'Chai & Snacks', keywords: 'biscuit cookie butter parle snack sweet' },
      { id: 'samosa', label: 'Samosa', category: 'Chai & Snacks', keywords: 'samosa snack indian fried crispy chutney' },
      { id: 'chai-cup', label: 'Chai Cup', category: 'Chai & Snacks', keywords: 'chai cup tea steaming saucer masala warm' },
      { id: 'teapot', label: 'Teapot', category: 'Chai & Snacks', keywords: 'teapot kettle brew pour chai tea' },
      { id: 'chai-hamper', label: 'Chai Hamper', category: 'Chai & Snacks', keywords: 'hamper basket gift box festive tea patron' },
    ],
  },
  {
    id: 'jewels',
    label: 'Jewels & Gems',
    icons: [
      { id: 'sparkle', label: 'Spark', category: 'Jewels & Gems', keywords: 'sparkle shine twinkle glitter magic star' },
      { id: 'starlight', label: 'Starlight', category: 'Jewels & Gems', keywords: 'star gold bright super shine support' },
      { id: 'diamond', label: 'Sapphire Gem', category: 'Jewels & Gems', keywords: 'diamond sapphire jewel blue crystal gem youtube' },
      { id: 'ruby-flame', label: 'Ruby Flame', category: 'Jewels & Gems', keywords: 'ruby flame fire red gem hot super' },
      { id: 'tiara', label: 'Royal Tiara', category: 'Jewels & Gems', keywords: 'tiara crown amethyst purple vip legend' },
      { id: 'trophy', label: 'Trophy Cup', category: 'Jewels & Gems', keywords: 'trophy award champion gold winner hall fame' },
    ],
  },
  {
    id: 'dev',
    label: 'Dev & Open Source',
    icons: [
      { id: 'dev-coffee', label: 'Dev Coffee', category: 'Dev & Open Source', keywords: 'coffee cup takeaway code developer caffeine latte' },
      { id: 'bug-fix', label: 'Bug Squasher', category: 'Dev & Open Source', keywords: 'bug ladybug fix debug software code patch' },
      { id: 'lightning', label: 'API Bolt', category: 'Dev & Open Source', keywords: 'lightning bolt flash energy fast api zap' },
      { id: 'server', label: 'Server Rack', category: 'Dev & Open Source', keywords: 'server rack cloud hosting database backend' },
      { id: 'rocket', label: 'OSS Rocket', category: 'Dev & Open Source', keywords: 'rocket launch ship release startup space' },
      { id: 'gold-medal', label: 'Gold Medal', category: 'Dev & Open Source', keywords: 'medal gold sponsor ribbon award badge' },
    ],
  },
  {
    id: 'writers',
    label: 'Writers & Bloggers',
    icons: [
      { id: 'espresso', label: 'Espresso', category: 'Writers & Bloggers', keywords: 'espresso coffee dark cup roast article' },
      { id: 'bookmark', label: 'Bookmark', category: 'Writers & Bloggers', keywords: 'bookmark ribbon save read page chapter' },
      { id: 'notebook', label: 'Notebook', category: 'Writers & Bloggers', keywords: 'notebook journal diary spiral notes write' },
      { id: 'fountain-pen', label: 'Fountain Pen', category: 'Writers & Bloggers', keywords: 'pen fountain ink nib write essay author' },
      { id: 'paperback', label: 'Paperback', category: 'Writers & Bloggers', keywords: 'book paperback novel story read cover' },
      { id: 'quill', label: 'Golden Quill', category: 'Writers & Bloggers', keywords: 'quill feather pen ink writer classic' },
    ],
  },
  {
    id: 'artists',
    label: 'Artists & Designers',
    icons: [
      { id: 'pencil', label: 'Pencil', category: 'Artists & Designers', keywords: 'pencil draw sketch graphite yellow eraser' },
      { id: 'sketchpad', label: 'Sketchpad', category: 'Artists & Designers', keywords: 'sketchpad drawing pad art draft doodle' },
      { id: 'paintbrush', label: 'Paintbrush', category: 'Artists & Designers', keywords: 'paintbrush brush paint bristle art stroke' },
      { id: 'palette', label: 'Color Palette', category: 'Artists & Designers', keywords: 'palette paint colors artist design studio' },
      { id: 'framed-art', label: 'Framed Print', category: 'Artists & Designers', keywords: 'frame painting art print landscape picture' },
      { id: 'gallery', label: 'Gallery', category: 'Artists & Designers', keywords: 'gallery museum pillar architecture art patron' },
    ],
  },
  {
    id: 'gamers',
    label: 'Gamers & Streamers',
    icons: [
      { id: 'energy-can', label: 'Energy Drink', category: 'Gamers & Streamers', keywords: 'energy drink can soda boost gamer clutch' },
      { id: 'potion', label: 'Health Potion', category: 'Gamers & Streamers', keywords: 'potion flask elixir bottle magic heal rpg' },
      { id: 'gamepad', label: 'Controller', category: 'Gamers & Streamers', keywords: 'gamepad controller console joystick play gamer' },
      { id: 'fire-badge', label: 'MVP Flame', category: 'Gamers & Streamers', keywords: 'fire flame streak mvp hot clutch play' },
      { id: 'shield', label: 'Squad Shield', category: 'Gamers & Streamers', keywords: 'shield defense armor squad carry gamer' },
      { id: 'legend-cup', label: 'Esports Cup', category: 'Gamers & Streamers', keywords: 'esports cup legend stream champion purple' },
    ],
  },
  {
    id: 'fitness',
    label: 'Fitness & Wellness',
    icons: [
      { id: 'water-bottle', label: 'Shaker Bottle', category: 'Fitness & Wellness', keywords: 'water bottle hydration electrolytes gym shaker' },
      { id: 'banana', label: 'Banana', category: 'Fitness & Wellness', keywords: 'banana fruit energy preworkout potassium' },
      { id: 'salad-bowl', label: 'Clean Meal', category: 'Fitness & Wellness', keywords: 'salad bowl healthy food greens nutrition' },
      { id: 'dumbbell', label: 'Dumbbell', category: 'Fitness & Wellness', keywords: 'dumbbell weight gym strength fitness lift' },
      { id: 'boxing-glove', label: 'Boxing Glove', category: 'Fitness & Wellness', keywords: 'boxing glove punch fight gear training' },
      { id: 'champion-belt', label: 'Champion Belt', category: 'Fitness & Wellness', keywords: 'belt champion fitness wrestling victory gold' },
    ],
  },
  {
    id: 'music',
    label: 'Music & Podcasts',
    icons: [
      { id: 'music-note', label: 'Music Note', category: 'Music & Podcasts', keywords: 'music note tune song melody beat audio' },
      { id: 'headphones', label: 'Headphones', category: 'Music & Podcasts', keywords: 'headphones audio podcast listen vibes studio' },
      { id: 'guitar', label: 'Acoustic Guitar', category: 'Music & Podcasts', keywords: 'guitar strings acoustic music instrument play' },
      { id: 'studio-mic', label: 'Studio Mic', category: 'Music & Podcasts', keywords: 'microphone mic podcast broadcast audio studio' },
      { id: 'vinyl', label: 'Vinyl LP', category: 'Music & Podcasts', keywords: 'vinyl record album disc music retro lp' },
      { id: 'gold-record', label: 'Gold Record', category: 'Music & Podcasts', keywords: 'gold record platinum award album producer' },
    ],
  },
  {
    id: 'educators',
    label: 'Educators & Mentors',
    icons: [
      { id: 'coffee-mug', label: 'Study Mug', category: 'Educators & Mentors', keywords: 'mug coffee tea study warm cup ceramic' },
      { id: 'cheat-sheet', label: 'Cheat Sheet', category: 'Educators & Mentors', keywords: 'notes sheet checklist clipboard study guide' },
      { id: 'open-book', label: 'Reference Book', category: 'Educators & Mentors', keywords: 'open book textbook study lesson pages' },
      { id: 'lightbulb', label: 'Idea Bulb', category: 'Educators & Mentors', keywords: 'lightbulb idea bright course tip learn' },
      { id: 'grad-cap', label: 'Grad Cap', category: 'Educators & Mentors', keywords: 'graduation cap mortarboard mentor degree edu' },
      { id: 'diploma', label: 'Scholarship', category: 'Educators & Mentors', keywords: 'diploma scroll certificate award student' },
    ],
  },
  {
    id: 'photo',
    label: 'Photo & Film',
    icons: [
      { id: 'latte', label: 'Edit Latte', category: 'Photo & Film', keywords: 'latte iced coffee glass cream edit' },
      { id: 'film-roll', label: 'Film Roll', category: 'Photo & Film', keywords: 'film roll 35mm analog photo cinema' },
      { id: 'battery', label: 'Camera Battery', category: 'Photo & Film', keywords: 'battery charge power green shoot energy' },
      { id: 'camera', label: 'Camera', category: 'Photo & Film', keywords: 'camera lens photography mirrorless vlog' },
      { id: 'clapperboard', label: 'Clapperboard', category: 'Photo & Film', keywords: 'clapperboard cinema movie film director action' },
      { id: 'director-star', label: 'Cinema Reel', category: 'Photo & Film', keywords: 'film reel director movie star cinema' },
    ],
  },
  {
    id: 'food',
    label: 'Food & Cooking',
    icons: [
      { id: 'spice-jar', label: 'Spice Jar', category: 'Food & Cooking', keywords: 'spice jar masala saffron seasoning kitchen' },
      { id: 'masala-bowl', label: 'Masala Bowl', category: 'Food & Cooking', keywords: 'bowl curry ramen soup hot food cooking' },
      { id: 'mithai', label: 'Sweet Mithai', category: 'Food & Cooking', keywords: 'mithai barfi laddu indian sweet festive' },
      { id: 'chef-knife', label: 'Chef Knife', category: 'Food & Cooking', keywords: 'knife chef kitchen blade cooking culinary' },
      { id: 'platter', label: 'Tasting Platter', category: 'Food & Cooking', keywords: 'platter cloche silver tray dining feast' },
      { id: 'chef-hat', label: 'Chef Hat', category: 'Food & Cooking', keywords: 'chef hat toque cooking baker master' },
    ],
  },
  {
    id: 'travel',
    label: 'Travel & Vlogs',
    icons: [
      { id: 'map-pin', label: 'Map Pin', category: 'Travel & Vlogs', keywords: 'map pin location travel spot vlog' },
      { id: 'ticket', label: 'Train Ticket', category: 'Travel & Vlogs', keywords: 'ticket train boarding pass travel journey' },
      { id: 'compass', label: 'Compass', category: 'Travel & Vlogs', keywords: 'compass explore adventure direction travel' },
      { id: 'tent', label: 'Camp Tent', category: 'Travel & Vlogs', keywords: 'tent camping outdoor nature hike stars' },
      { id: 'airplane', label: 'Airplane', category: 'Travel & Vlogs', keywords: 'airplane flight jet travel trip sky' },
      { id: 'globe', label: 'World Globe', category: 'Travel & Vlogs', keywords: 'globe earth world travel map explore' },
    ],
  },
  {
    id: 'tech',
    label: 'Tech & Gadgets',
    icons: [
      { id: 'usb-plug', label: 'USB-C Cable', category: 'Tech & Gadgets', keywords: 'usb cable plug charger tech gadget' },
      { id: 'keycap', label: 'Keycap', category: 'Tech & Gadgets', keywords: 'keycap mechanical keyboard desk setup tech' },
      { id: 'smartwatch', label: 'Smart Watch', category: 'Tech & Gadgets', keywords: 'smartwatch watch wearable gadget fitness' },
      { id: 'laptop', label: 'Laptop', category: 'Tech & Gadgets', keywords: 'laptop computer macbook desk code review' },
      { id: 'gpu', label: 'GPU Card', category: 'Tech & Gadgets', keywords: 'gpu graphics card pc gaming hardware fan' },
      { id: 'chip', label: 'Silicon Chip', category: 'Tech & Gadgets', keywords: 'chip cpu processor silicon tech lab' },
    ],
  },
  {
    id: 'comedy',
    label: 'Comedy & Memes',
    icons: [
      { id: 'laugh-badge', label: 'Laugh Badge', category: 'Comedy & Memes', keywords: 'laugh lol funny smile comedy meme joy' },
      { id: 'popcorn', label: 'Popcorn Tub', category: 'Comedy & Memes', keywords: 'popcorn cinema movie snacks binge comedy' },
      { id: 'stage-mic', label: 'Stage Mic', category: 'Comedy & Memes', keywords: 'stage mic standup comedy retro microphone' },
      { id: 'comedy-mask', label: 'Comedy Mask', category: 'Comedy & Memes', keywords: 'mask theatre drama comedy act show' },
      { id: 'party-popper', label: 'Party Popper', category: 'Comedy & Memes', keywords: 'party popper confetti celebrate viral hit' },
      { id: 'spotlight', label: 'Spotlight', category: 'Comedy & Memes', keywords: 'spotlight stage light show theater vip' },
    ],
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle & Style',
    icons: [
      { id: 'sunglasses', label: 'Sunglasses', category: 'Lifestyle & Style', keywords: 'sunglasses shades eyewear fashion cool style' },
      { id: 'wrist-watch', label: 'Classic Watch', category: 'Lifestyle & Style', keywords: 'watch wristwatch timepiece luxury fashion style' },
      { id: 'sneaker', label: 'Sneaker', category: 'Lifestyle & Style', keywords: 'sneaker shoe kicks streetwear fashion fit' },
      { id: 'tailored-suit', label: 'Sharp Blazer', category: 'Lifestyle & Style', keywords: 'suit blazer jacket menswear fashion formal style' },
      { id: 'shopping-bag', label: 'Boutique Bag', category: 'Lifestyle & Style', keywords: 'shopping bag tote fashion wardrobe boutique gift' },
      { id: 'diamond-ring', label: 'Diamond Ring', category: 'Lifestyle & Style', keywords: 'ring diamond jewelry luxury style icon' },
    ],
  },
  {
    id: 'perfumes',
    label: 'Perfumes & Scents',
    icons: [
      { id: 'scent-strip', label: 'Scent Blotter', category: 'Perfumes & Scents', keywords: 'blotter strip tester sniff perfume fragrance note' },
      { id: 'decant-vial', label: '2ml Decant', category: 'Perfumes & Scents', keywords: 'decant sample vial atomizer perfume fragrance' },
      { id: 'travel-spray', label: 'Travel Atomizer', category: 'Perfumes & Scents', keywords: 'travel spray mist pocket atomizer perfume cologne' },
      { id: 'perfume', label: 'EDP Flacon', category: 'Perfumes & Scents', keywords: 'perfume edp cologne fragrance flacon bottle scent' },
      { id: 'attar-bottle', label: 'Royal Attar', category: 'Perfumes & Scents', keywords: 'attar oud oil crystal bottle indian fragrance luxury' },
      { id: 'discovery-set', label: 'Niche Coffret', category: 'Perfumes & Scents', keywords: 'discovery set coffret perfume box collector gift' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance & Markets',
    icons: [
      { id: 'rupee-coin', label: 'Rupee Coin', category: 'Finance & Markets', keywords: 'rupee coin money inr gold finance tip' },
      { id: 'piggy-bank', label: 'Piggy Bank', category: 'Finance & Markets', keywords: 'piggy bank savings money coin finance' },
      { id: 'savings-jar', label: 'Savings Jar', category: 'Finance & Markets', keywords: 'jar savings coins compound interest money' },
      { id: 'candlestick', label: 'Market Chart', category: 'Finance & Markets', keywords: 'candlestick chart stocks trading graph alpha' },
      { id: 'market-bull', label: 'Market Bull', category: 'Finance & Markets', keywords: 'bull bullish stock market finance statue' },
      { id: 'vault', label: 'Wealth Vault', category: 'Finance & Markets', keywords: 'vault safe bank wealth portfolio security' },
    ],
  },
  {
    id: 'books',
    label: 'Books & Study',
    icons: [
      { id: 'sticky-note', label: 'Sticky Note', category: 'Books & Study', keywords: 'sticky note postit reminder recap study' },
      { id: 'highlighter', label: 'Highlighter', category: 'Books & Study', keywords: 'highlighter marker neon study note key' },
      { id: 'reading-lamp', label: 'Reading Lamp', category: 'Books & Study', keywords: 'lamp desk study reading light warm' },
      { id: 'book-stack', label: 'Book Stack', category: 'Books & Study', keywords: 'books stack hardcover library reading' },
      { id: 'hourglass', label: 'Hourglass', category: 'Books & Study', keywords: 'hourglass timer pomodoro study focus sand' },
      { id: 'owl-badge', label: 'Scholar Owl', category: 'Books & Study', keywords: 'owl wisdom library scholar study bird' },
    ],
  },
  {
    id: 'universal',
    label: 'Universal & Extras',
    icons: [
      { id: 'heart', label: 'Much Love', category: 'Universal & Extras', keywords: 'heart love care appreciate support pink red' },
      { id: 'plant', label: 'Sprout Plant', category: 'Universal & Extras', keywords: 'plant sprout pot grow nature green' },
      { id: 'envelope', label: 'Fan Mail', category: 'Universal & Extras', keywords: 'envelope letter mail thank you message note' },
      { id: 'magic-wand', label: 'Magic Wand', category: 'Universal & Extras', keywords: 'wand magic star sparkle creative wizard' },
    ],
  },
]

export const ALL_GIFT_ICONS: GiftIconMeta[] = GIFT_ICON_CATEGORIES.flatMap((c) => c.icons)

export const GIFT_ICON_MAP: Record<string, GiftIconMeta> = Object.fromEntries(
  ALL_GIFT_ICONS.map((icon) => [icon.id, icon])
)

export function resolveGiftIconId(raw?: string | null): string {
  if (raw && raw in GIFT_ICON_MAP) return raw
  return DEFAULT_GIFT_ICON
}
