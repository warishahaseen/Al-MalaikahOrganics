// Saara text aur products yahin se change hota hai. Order: [English, Hindi, Urdu]
export type T = [string, string, string];
export const WHATSAPP = ''; // e.g. '919876543210' — khaali ho to order button nahi dikhega
export const nav: Record<'talbina'|'honey'|'recipe'|'harvest'|'crystal', T> = {
  talbina: ['Talbina','तलबीना','تلبینہ'], honey: ['Honey','शहद','شہد'],
  recipe: ['How to cook','बनाने का तरीका','بنانے کا طریقہ'],
  harvest: ['Our harvest','शहद निकालना','شہد نکالنا'], crystal: ['Crystallisation','शहद का जमना','شہد کا جمنا'],
};
export const hero = {
  title: ['Talbina and honey, kept simple','तलबीना और शहद, सादा और सच्चा','تلبینہ اور شہد، سادہ اور خالص'] as T,
  text: ['Barley talbina and honey that comes to you straight from the beehive.','जौ का तलबीना और सीधे छत्ते से आया शहद।','جَو کا تلبینہ اور سیدھا چھتے سے آیا ہوا شہد۔'] as T,
  cta: ['See products','प्रोडक्ट देखें','مصنوعات دیکھیں'] as T,
};
export type Product = { img: string; name: T; note: T };
export const talbina: Product[] = [
  { img:'talbina-plain', name:['Plain Talbina','सादा तलबीना','سادہ تلبینہ'], note:['Simple barley, sweeten it your way.','सिर्फ़ जौ, मिठास अपनी पसंद से।','صرف جَو، مٹھاس اپنی پسند سے۔'] },
  { img:'mawa-classic', name:['Mawa Mix','मावा मिक्स','میوہ مکس'], note:['With mawa, dates, almonds and saffron.','मावा, खजूर, बादाम और केसर के साथ।','ماوا، کھجور، بادام اور زعفران کے ساتھ۔'] },
  { img:'mawa-choco', name:['Mawa Mix Chocolate','मावा मिक्स चॉकलेट','میوہ مکس چاکلیٹ'], note:['With mawa, cocoa, dates and almonds.','मावा, कोको, खजूर और बादाम के साथ।','ماوا، کوکو، کھجور اور بادام کے ساتھ۔'] },
  { img:'mawa-sugarfree', name:['Mawa Mix Sugar Free','मावा मिक्स शुगर फ्री','میوہ مکس شوگر فری'], note:['No added sugar. Dates and honey contain natural sugar.','अलग से चीनी नहीं। खजूर और शहद में प्राकृतिक शक्कर होती है।','اضافی چینی نہیں۔ کھجور اور شہد میں قدرتی شکر ہوتی ہے۔'] },
];
const honeyNote: T = ['Direct from the beehive.','सीधे मधुमक्खी के छत्ते से।','سیدھا شہد کے چھتے سے۔'];
export const honey: Product[] = [
  { img:'honey-500', name:['Honey 500 g','शहद 500 ग्राम','شہد 500 گرام'], note:honeyNote },
  { img:'honey-250', name:['Honey 250 g','शहद 250 ग्राम','شہد 250 گرام'], note:honeyNote },
];
export const recipe: T[] = [
  ['Take 2 tsp talbina in 1 cup of milk and mix well.','1 कप दूध में 2 चम्मच (tsp) तलबीना डालकर अच्छे से मिलाएँ।','1 کپ دودھ میں 2 چائے کے چمچ تلبینہ اچھی طرح ملائیں۔'],
  ['Cook for 3–5 minutes, stirring.','चलाते हुए 3–5 मिनट पकाएँ।','چمچ چلاتے ہوئے 3 سے 5 منٹ پکائیں۔'],
  ['When it boils and thickens like kheer, it is ready.','उबलकर खीर जैसा गाढ़ा हो जाए तो तैयार है।','ابل کر کھیر جیسا گاڑھا ہو جائے تو تیار ہے۔'],
  ['Serve with honey on top.','ऊपर से शहद डालकर परोसें।','اوپر سے شہد ڈال کر پیش کریں۔'],
];
export const harvest: T[] = [
  ['Our honey comes from wild combs on forest trees.','हमारा शहद जंगल के पेड़ों पर लगे जंगली छत्तों से आता है।','ہمارا شہد جنگل کے درختوں پر لگے قدرتی چھتوں سے آتا ہے۔'],
  ['We collect only the surplus honey, carefully.','हम सिर्फ़ अतिरिक्त शहद ही सावधानी से लेते हैं।','ہم صرف زائد شہد ہی احتیاط سے لیتے ہیں۔'],
  ['The bees and the brood part of the comb are left, so the colony can carry on.','मधुमक्खियाँ और बच्चों वाला हिस्सा छोड़ दिया जाता है, ताकि कॉलोनी बनी रहे।','مکھیاں اور بچوں والا حصہ چھوڑ دیا جاتا ہے تاکہ کالونی قائم رہے۔'],
];
export const crystal = {
  intro: ['Honey turning thick or grainy is natural. It happens because of its own sugars, mainly glucose.','शहद का गाढ़ा या दानेदार होना प्राकृतिक है। ऐसा उसकी अपनी शक्कर, ख़ासकर ग्लूकोज़, से होता है।','شہد کا گاڑھا یا دانے دار ہونا قدرتی ہے۔ یہ اس کی اپنی شکر، خاص طور پر گلوکوز، سے ہوتا ہے۔'] as T,
  ok: ['Normal: fine creamy or coarse grains, settled at the bottom or across the whole jar, often lighter in colour.','सामान्य: महीन मलाईदार या मोटे दाने, नीचे या पूरे जार में, रंग अक्सर हल्का।','عام بات: باریک ملائم یا موٹے دانے، تہہ میں یا پورے جار میں، رنگ اکثر ہلکا۔'] as T,
  bad: ['Not crystallisation: sour smell, foam or rising bubbles can mean fermentation. Do not eat it; contact us.','यह जमना नहीं: खट्टी गंध, झाग या उठते बुलबुले ख़मीर का संकेत हो सकते हैं। न खाएँ, हमसे संपर्क करें।','یہ جمنا نہیں: کھٹی بو، جھاگ یا بلبلے خمیر کی علامت ہو سکتے ہیں۔ استعمال نہ کریں، ہم سے رابطہ کریں۔'] as T,
  fix: ['To make it liquid again, keep the jar in warm (not boiling) water. Do not microwave.','दोबारा पतला करने के लिए जार को गुनगुने (उबलते नहीं) पानी में रखें। माइक्रोवेव न करें।','دوبارہ پتلا کرنے کے لیے جار نیم گرم (ابلتے نہیں) پانی میں رکھیں۔ مائیکرو ویو نہ کریں۔'] as T,
};
export const infant: T = ['Do not give honey to children under 1 year.','1 साल से छोटे बच्चे को शहद न दें।','1 سال سے کم عمر بچے کو شہد نہ دیں۔'];
export const order: T = ['Order on WhatsApp','WhatsApp पर ऑर्डर करें','واٹس ایپ پر آرڈر کریں'];
