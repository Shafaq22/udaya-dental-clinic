// ====== Clinic data (sourced from JustDial scrape) ======
const CLINIC = {
  name: "Udaya Children & Dental Hospital",
  phone: "8181080108",
  whatsapp: "918181080108",
  address: "New Town, Near Beside Hashmi Enterprises, Opposite Susrutha People Hospital Street, Mahabubnagar, Telangana – 509001",
  city: "Mahabubnagar",
  rating: "4.9",
  ratingCount: "78",
  geo: { lat: "16.7483398", lng: "78.0008302" },
  justdial: "https://www.justdial.com/Mahabubnagar/Udaya-Children-Dental-Hospital-Beside-Hashmi-Enterprises-Opposite-Susrutha-People-Hospital-Street-New-Town/9999P8542-8542-211026174606-L7L1_BZDET"
};

const TREATMENTS = [
  { img: "images/treat-24h-dentist.jpg", icon: "🦷", title: "24-Hour Dentists", desc: "Round-the-clock emergency dental care — any time, day or night." },
  { img: "images/treat-consultation.jpg", icon: "🩺", title: "Dental Consultation", desc: "Expert check-ups with personalized treatment plans tailored to you." },
  { img: "images/treat-fever.jpg", icon: "😷", title: "Viral Fever Management", desc: "Timely diagnosis and care for childhood viral fevers." },
  { img: "images/treat-prosthodontics.jpg", icon: "🦿", title: "Fixed Prosthodontics", desc: "Crowns, bridges & implants to restore function and aesthetics." },
  { img: "images/treat-maxillofacial.jpg", icon: "😊", title: "Maxillofacial Prosthetics", desc: "Specialized rehab for congenital or acquired facial anomalies." },
  { img: "images/treat-surgery.jpg", icon: "🔧", title: "Oral & Maxillofacial Surgery", desc: "Cleft lip/palate, jaw deformities & facial trauma care." },
  { img: "images/treat-patient-centric.jpg", icon: "💙", title: "Patient-Centric Approach", desc: "Compassionate, family-friendly care in a calm environment." },
  { img: "images/treat-pediatric.jpg", icon: "👶", title: "Pediatric Specialist Care", desc: "Dedicated child healthcare from an experienced team." }
];

const GALLERY = [
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-t32coo55pf.jpg",
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-2biyndg9r5.jpg",
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-3owp4di4ot.jpg",
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-jhqmx1d0i7.jpg",
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-jjo1g2f8pa.jpg",
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-lpw6d9g2i7.jpg",
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-0acwr1ii2z.jpg",
  "https://images.jdmagicbox.com/comp/mahabubnagar/l1/9999p8542.8542.211026174606.l7l1/catalogue/udaya-children-and-dental-hospital-new-town-mahabubnagar-children-hospitals-en94vwkypc.jpg"
];

const TIMINGS = [
  { day: "Monday", time: "Open 24 Hrs" },
  { day: "Tuesday", time: "Open 24 Hrs" },
  { day: "Wednesday", time: "Open 24 Hrs" },
  { day: "Thursday", time: "Open 24 Hrs" },
  { day: "Friday", time: "Open 24 Hrs" },
  { day: "Saturday", time: "Open 24 Hrs" },
  { day: "Sunday", time: "Open 24 Hrs" }
];

const REVIEWS = [
  { author: "vinod Kumar m", date: "21st December, 2025", rating: 5,
    text: "Best doctor children specialist. Satisfied treatment and doctor hourly basic visit. I am fully satisfied, tq sir." },
  { author: "suman Reddy", date: "7th February, 2023", rating: 5,
    text: "Best dental treatment in Mahabubnagar. Dr Udaysree madam is very polite, patient and gentle and made me feel very comfortable. She explained everything in detail about my root canal treatment. Fully satisfied." },
  { author: "pradad", date: "26th February, 2023", rating: 3,
    text: "Low standard care." }
];
