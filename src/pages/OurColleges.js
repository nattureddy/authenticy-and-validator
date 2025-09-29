import React from "react";
import Footer from "../components/Footer"; // Using external import as requested
import Navbar from "../components/Navbar"; // Using external import as requested

// Updated and expanded college data
const colleges = [
  { name: "Indian Institute of Technology, Delhi", location: "Delhi", logo: "https://via.placeholder.com/100?text=IITD", description: "Leading technical institute." },
  { name: "National Institute of Technology, Trichy", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=NITT", description: "Trusted engineering university." },
  { name: "Jawaharlal Nehru University", location: "New Delhi", logo: "https://via.placeholder.com/100?text=JNU", description: "Partnered for secure verification." },
  { name: "Birla Institute of Technology and Science, Pilani", location: "Rajasthan", logo: "https://via.placeholder.com/100?text=BITS", description: "Collaborating for secure verification." },
  { name: "University of Mumbai", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=MumbaiU", description: "Trusted academic partner." },
  { name: "Indian Institute of Science, Bangalore", location: "Karnataka", logo: "https://via.placeholder.com/100?text=IISc", description: "Premier research and education institution." },
  { name: "Indian Institute of Technology, Bombay", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=IITB", description: "World-renowned technical institute." },
  { name: "Indian Institute of Technology, Kharagpur", location: "West Bengal", logo: "https://via.placeholder.com/100?text=IITKGP", description: "Oldest and largest IIT." },
  { name: "Indian Institute of Technology, Madras", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=IITM", description: "Known for cutting-edge research." },
  { name: "Indian Institute of Technology, Kanpur", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=IITK", description: "Pioneer in computer science." },
  { name: "Indian Institute of Technology, Roorkee", location: "Uttarakhand", logo: "https://via.placeholder.com/100?text=IITR", description: "Oldest technical institution." },
  { name: "Indian Institute of Technology, Guwahati", location: "Assam", logo: "https://via.placeholder.com/100?text=IITG", description: "Leading institute in Northeast India." },
  { name: "Indian Institute of Technology, Hyderabad", location: "Telangana", logo: "https://via.placeholder.com/100?text=IITH", description: "Modern research-centric institute." },
  { name: "National Institute of Technology, Warangal", location: "Telangana", logo: "https://via.placeholder.com/100?text=NITW", description: "Prominent engineering college." },
  { name: "National Institute of Technology, Karnataka", location: "Karnataka", logo: "https://via.placeholder.com/100?text=NITK", description: "Coastal engineering excellence." },
  { name: "National Institute of Technology, Rourkela", location: "Odisha", logo: "https://via.placeholder.com/100?text=NITR", description: "Known for its steel city location." },
  { name: "National Institute of Technology, Calicut", location: "Kerala", logo: "https://via.placeholder.com/100?text=NITC", description: "Top-tier technical education." },
  { name: "Vellore Institute of Technology", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=VIT", description: "Largest private university." },
  { name: "Amrita Vishwa Vidyapeetham", location: "Kerala", logo: "https://via.placeholder.com/100?text=Amrita", description: "Leading private research university." },
  { name: "Manipal Academy of Higher Education", location: "Karnataka", logo: "https://via.placeholder.com/100?text=MAHE", description: "Premier private institution." },
  { name: "SRM Institute of Science and Technology", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=SRMIST", description: "Recognized for engineering and technology." },
  { name: "Anna University", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=AU", description: "Top state-level technical university." },
  { name: "Delhi Technological University", location: "Delhi", logo: "https://via.placeholder.com/100?text=DTU", description: "One of Delhi's leading engineering colleges." },
  { name: "University of Delhi", location: "Delhi", logo: "https://via.placeholder.com/100?text=DU", description: "A premier central university." },
  { name: "Panjab University", location: "Chandigarh", logo: "https://via.placeholder.com/100?text=PU", description: "A top-tier public university." },
  { name: "Savitribai Phule Pune University", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=SPPU", description: "Leading state university." },
  { name: "Osmania University", location: "Telangana", logo: "https://via.placeholder.com/100?text=OU", description: "One of the oldest universities in India." },
  { name: "Aligarh Muslim University", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=AMU", description: "A historical central university." },
  { name: "Banaras Hindu University", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=BHU", description: "One of the largest residential universities." },
  { name: "Jamia Millia Islamia", location: "New Delhi", logo: "https://via.placeholder.com/100?text=JMI", description: "A prestigious central university." },
  { name: "Indian Statistical Institute", location: "West Bengal", logo: "https://via.placeholder.com/100?text=ISI", description: "Focused on statistics and related sciences." },
  { name: "Tata Institute of Fundamental Research", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=TIFR", description: "India's premier center for science research." },
  { name: "Indian Institute of Science Education and Research, Pune", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=IISERP", description: "Promoting research in basic sciences." },
  { name: "Indian Institute of Management, Ahmedabad", location: "Gujarat", logo: "https://via.placeholder.com/100?text=IIMA", description: "One of India's top business schools." },
  { name: "Indian Institute of Management, Bangalore", location: "Karnataka", logo: "https://via.placeholder.com/100?text=IIMB", description: "Leading management institute." },
  { name: "Indian Institute of Management, Calcutta", location: "West Bengal", logo: "https://via.placeholder.com/100?text=IIMC", description: "Pioneer in management education." },
  { name: "National Institute of Design", location: "Gujarat", logo: "https://via.placeholder.com/100?text=NID", description: "Leading design school." },
  { name: "All India Institute of Medical Sciences, Delhi", location: "New Delhi", logo: "https://via.placeholder.com/100?text=AIIMS", description: "Top medical research and education center." },
  { name: "Christian Medical College, Vellore", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=CMC", description: "Renowned medical education institution." },
  { name: "Post Graduate Institute of Medical Education and Research", location: "Chandigarh", logo: "https://via.placeholder.com/100?text=PGIMER", description: "Leading medical research institute." },
  { name: "Kalinga Institute of Industrial Technology", location: "Odisha", logo: "https://via.placeholder.com/100?text=KIIT", description: "One of the fastest-growing universities." },
  { name: "Graphic Era University", location: "Uttarakhand", logo: "https://via.placeholder.com/100?text=GEU", description: "Known for technology and management." },
  { name: "University of Hyderabad", location: "Telangana", logo: "https://via.placeholder.com/100?text=UoH", description: "A premier central university in South India." },
  { name: "Jamia Hamdard", location: "New Delhi", logo: "https://via.placeholder.com/100?text=JH", description: "Institution for medical and allied sciences." },
  { name: "Thapar Institute of Engineering and Technology", location: "Punjab", logo: "https://via.placeholder.com/100?text=TIET", description: "Known for its engineering programs." },
  { name: "Amity University, Noida", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=Amity", description: "Leading private multi-campus university." },
  { name: "Symbiosis International University", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=SIU", description: "Known for its law and business schools." },
  { name: "Christ University", location: "Karnataka", logo: "https://via.placeholder.com/100?text=CU", description: "A reputed private university." },
  { name: "Indian Institute of Technology, Bhubaneswar", location: "Odisha", logo: "https://via.placeholder.com/100?text=IITBBS", description: "Modern technical institute." },
  { name: "Indian Institute of Technology, Gandhinagar", location: "Gujarat", logo: "https://via.placeholder.com/100?text=IITGN", description: "Research-focused engineering institute." },
  { name: "Indian Institute of Technology, Patna", location: "Bihar", logo: "https://via.placeholder.com/100?text=IITP", description: "Rapidly growing technical institute." },
  { name: "Indian Institute of Technology, Ropar", location: "Punjab", logo: "https://via.placeholder.com/100?text=IITRPR", description: "Known for its campus on the banks of Sutlej." },
  { name: "Indian Institute of Technology, Indore", location: "Madhya Pradesh", logo: "https://via.placeholder.com/100?text=IITI", description: "Focused on research and interdisciplinary studies." },
  { name: "Indian Institute of Technology, Jodhpur", location: "Rajasthan", logo: "https://via.placeholder.com/100?text=IITJ", description: "Desert-based technical institute." },
  { name: "Indian Institute of Technology, Mandi", location: "Himachal Pradesh", logo: "https://via.placeholder.com/100?text=IITMandi", description: "Himalayan technical institute." },
  { name: "Indian Institute of Technology, Varanasi", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=IITBHU", description: "Historical and prestigious institute." },
  { name: "Indian Institute of Technology, Tirupati", location: "Andhra Pradesh", logo: "https://via.placeholder.com/100?text=IITT", description: "A new-generation IIT." },
  { name: "Indian Institute of Technology, Palakkad", location: "Kerala", logo: "https://via.placeholder.com/100?text=IITPKD", description: "Focusing on science and technology." },
  { name: "Indian Institute of Technology, Jammu", location: "Jammu and Kashmir", logo: "https://via.placeholder.com/100?text=IITJMU", description: "Northernmost technical institute." },
  { name: "Indian Institute of Technology, Dhanbad", location: "Jharkhand", logo: "https://via.placeholder.com/100?text=IITDHN", description: "Known for mining and engineering." },
  { name: "National Institute of Technology, Kurukshetra", location: "Haryana", logo: "https://via.placeholder.com/100?text=NITKKR", description: "A premier engineering college." },
  { name: "National Institute of Technology, Surathkal", location: "Karnataka", logo: "https://via.placeholder.com/100?text=NITK", description: "Coastal technical excellence." },
  { name: "National Institute of Technology, Durgapur", location: "West Bengal", logo: "https://via.placeholder.com/100?text=NITDGP", description: "Known for engineering programs." },
  { name: "National Institute of Technology, Nagpur", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=NITNAG", description: "Central India technical hub." },
  { name: "National Institute of Technology, Silchar", location: "Assam", logo: "https://via.placeholder.com/100?text=NITS", description: "A premier technical institute in Assam." },
  { name: "National Institute of Technology, Patna", location: "Bihar", logo: "https://via.placeholder.com/100?text=NITP", description: "Engineering excellence in Bihar." },
  { name: "Indian Institute of Information Technology, Allahabad", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=IIITA", description: "Pioneer in IT education." },
  { name: "Indian Institute of Information Technology, Hyderabad", location: "Telangana", logo: "https://via.placeholder.com/100?text=IIITH", description: "Leading institute for computer science." },
  { name: "Motilal Nehru National Institute of Technology, Allahabad", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=MNNIT", description: "A prestigious engineering institute." },
  { name: "Visvesvaraya National Institute of Technology", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=VNIT", description: "Central India's technical powerhouse." },
  { name: "Malaviya National Institute of Technology, Jaipur", location: "Rajasthan", logo: "https://via.placeholder.com/100?text=MNIT", description: "Known for its engineering programs." },
  { name: "Netaji Subhas University of Technology", location: "Delhi", logo: "https://via.placeholder.com/100?text=NSUT", description: "A leading engineering university in Delhi." },
  { name: "Guru Gobind Singh Indraprastha University", location: "Delhi", logo: "https://via.placeholder.com/100?text=IPU", description: "A state-level university in Delhi." },
  { name: "Jadavpur University", location: "West Bengal", logo: "https://via.placeholder.com/100?text=JU", description: "A prestigious public research university." },
  { name: "Andhra University", location: "Andhra Pradesh", logo: "https://via.placeholder.com/100?text=AU", description: "One of the oldest universities in India." },
  { name: "Bharathiar University", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=BU", description: "State university focused on research." },
  { name: "Cochin University of Science and Technology", location: "Kerala", logo: "https://via.placeholder.com/100?text=CUSAT", description: "Known for applied science and technology." },
  { name: "Maharaja Sayajirao University of Baroda", location: "Gujarat", logo: "https://via.placeholder.com/100?text=MSUB", description: "A premier public university." },
  { name: "Shiv Nadar University", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=SNU", description: "A private research university." },
  { name: "Jain University", location: "Karnataka", logo: "https://via.placeholder.com/100?text=JU", description: "Known for its management and IT programs." },
  { name: "Amity University, Mumbai", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=AmityM", description: "Private university in Mumbai." },
  { name: "LPU University", location: "Punjab", logo: "https://via.placeholder.com/100?text=LPU", description: "A large private university." },
  { name: "Chandigarh University", location: "Punjab", logo: "https://via.placeholder.com/100?text=CU", description: "A fast-growing private university." },
  { name: "Sharda University", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=SU", description: "Multi-disciplinary private university." },
  { name: "NIIT University", location: "Rajasthan", logo: "https://via.placeholder.com/100?text=NU", description: "Known for industry-linked education." },
  { name: "BITS, Hyderabad", location: "Telangana", logo: "https://via.placeholder.com/100?text=BITSH", description: "A campus of BITS Pilani." },
  { name: "BITS, Goa", location: "Goa", logo: "https://via.placeholder.com/100?text=BITSG", description: "A beautiful campus of BITS Pilani." },
  { name: "KIIT University", location: "Odisha", logo: "https://via.placeholder.com/100?text=KIIT", description: "Renowned for its engineering programs." },
  { name: "Lovely Professional University", location: "Punjab", logo: "https://via.placeholder.com/100?text=LPU", description: "One of the largest private universities." },
  { name: "Delhi School of Economics", location: "Delhi", logo: "https://via.placeholder.com/100?text=DSE", description: "A center for advanced economics studies." },
  { name: "Indian Institute of Foreign Trade", location: "New Delhi", logo: "https://via.placeholder.com/100?text=IIFT", description: "Premier business school for international trade." },
  { name: "Goa University", location: "Goa", logo: "https://via.placeholder.com/100?text=GoaU", description: "A public university in Goa." },
  { name: "Gujarat University", location: "Gujarat", logo: "https://via.placeholder.com/100?text=GU", description: "A state university in Gujarat." },
  { name: "Karnataka University", location: "Karnataka", logo: "https://via.placeholder.com/100?text=KU", description: "A public university in Karnataka." },
  { name: "Madras University", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=MU", description: "One of the oldest universities in India." },
  { name: "Mumbai University", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=MU", description: "A prestigious public university." },
  { name: "Pune University", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=PU", description: "A leading university in Pune." },
  { name: "University of Calcutta", location: "West Bengal", logo: "https://via.placeholder.com/100?text=UOC", description: "One of the oldest universities in Asia." },
  { name: "University of Kerala", location: "Kerala", logo: "https://via.placeholder.com/100?text=UOK", description: "A state university in Kerala." },
  { name: "University of Mysore", location: "Karnataka", logo: "https://via.placeholder.com/100?text=UOM", description: "A public state university." },
  { name: "University of Rajasthan", location: "Rajasthan", logo: "https://via.placeholder.com/100?text=UOR", description: "A public state university in Rajasthan." },
  { name: "Bharathidasan University", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=BDU", description: "Known for its academic programs." },
  { name: "Calicut University", location: "Kerala", logo: "https://via.placeholder.com/100?text=CU", description: "A state university in Kerala." },
  { name: "Karnataka State Open University", location: "Karnataka", logo: "https://via.placeholder.com/100?text=KSOU", description: "A distance education university." },
  { name: "Periyar University", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=PU", description: "A state university in Tamil Nadu." },
  { name: "Tamil Nadu Agricultural University", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=TNAU", description: "Focused on agricultural sciences." },
  { name: "Tamil Nadu Open University", location: "Tamil Nadu", logo: "https://via.placeholder.com/100?text=TNOU", description: "A state open university." },
  { name: "University of North Bengal", location: "West Bengal", logo: "https://via.placeholder.com/100?text=UNB", description: "A public state university." },
  { name: "Visva-Bharati University", location: "West Bengal", logo: "https://via.placeholder.com/100?text=VBU", description: "A central university founded by Tagore." },
  { name: "Indian Institute of Technology, Bhilai", location: "Chhattisgarh", logo: "https://via.placeholder.com/100?text=IITBHL", description: "New-generation technical institute." },
  { name: "Indian Institute of Technology, Goa", location: "Goa", logo: "https://via.placeholder.com/100?text=IITGOA", description: "A new IIT in Goa." },
  { name: "Indian Institute of Technology, Dharwad", location: "Karnataka", logo: "https://via.placeholder.com/100?text=IITDHD", description: "New-generation technical institute." },
  { name: "Indian Institute of Technology, Palakkad", location: "Kerala", logo: "https://via.placeholder.com/100?text=IITPKD", description: "A new IIT in Kerala." },
  { name: "Indian Institute of Technology, Tirupati", location: "Andhra Pradesh", logo: "https://via.placeholder.com/100?text=IITT", description: "A new IIT in Andhra Pradesh." },
  { name: "National Institute of Technology, Goa", location: "Goa", logo: "https://via.placeholder.com/100?text=NITGOA", description: "A new NIT in Goa." },
  { name: "National Institute of Technology, Puducherry", location: "Puducherry", logo: "https://via.placeholder.com/100?text=NITPY", description: "A new NIT in Puducherry." },
  { name: "National Institute of Technology, Sikkim", location: "Sikkim", logo: "https://via.placeholder.com/100?text=NITSK", description: "A new NIT in Sikkim." },
  { name: "National Institute of Technology, Uttarakhand", location: "Uttarakhand", logo: "https://via.placeholder.com/100?text=NITUK", description: "A new NIT in Uttarakhand." },
  { name: "National Institute of Technology, Manipur", location: "Manipur", logo: "https://via.placeholder.com/100?text=NITMN", description: "A new NIT in Manipur." },
  { name: "National Institute of Technology, Meghalaya", location: "Meghalaya", logo: "https://via.placeholder.com/100?text=NITMEG", description: "A new NIT in Meghalaya." },
  { name: "National Institute of Technology, Mizoram", location: "Mizoram", logo: "https://via.placeholder.com/100?text=NITMZ", description: "A new NIT in Mizoram." },
  { name: "National Institute of Technology, Nagaland", location: "Nagaland", logo: "https://via.placeholder.com/100?text=NITNL", description: "A new NIT in Nagaland." },
  { name: "National Institute of Technology, Arunachal Pradesh", location: "Arunachal Pradesh", logo: "https://via.placeholder.com/100?text=NITAP", description: "A new NIT in Arunachal Pradesh." },
  { name: "Indian Institute of Information Technology, Pune", location: "Maharashtra", logo: "https://via.placeholder.com/100?text=IIITP", description: "Focused on IT education." },
  { name: "Indian Institute of Information Technology, Lucknow", location: "Uttar Pradesh", logo: "https://via.placeholder.com/100?text=IIITL", description: "A new IIIT in Lucknow." },
  { name: "Indian Institute of Information Technology, Vadodara", location: "Gujarat", logo: "https://via.placeholder.com/100?text=IIITV", description: "A new IIIT in Vadodara." },
];

const OurColleges = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-200 font-sans">
      <Navbar isLoggedIn={true} />

      {/* Hero Section */}
      <section className="py-24 px-6 text-center bg-gray-900">
        <h1 className="text-5xl font-extrabold mb-4 text-white">
          Our <span className="text-orange-400">Collaborating</span> Colleges
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-400">
          CIPHER works with these trusted institutions to ensure the authenticity
          of academic certificates for students and employers.
        </p>
      </section>
      
      <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 w-full"></div>

      {/* Colleges Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {colleges.map((college, idx) => (
            <div
              key={idx}
              className="bg-gray-900 rounded-3xl shadow-xl p-6 hover:shadow-2xl transition transform hover:scale-105 border border-gray-800"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={college.logo}
                  alt={college.name}
                  className="w-16 h-16 rounded-full border-2 border-orange-500"
                />
                <h3 className="text-xl font-bold text-white">
                  {college.name}
                </h3>
              </div>
              <p className="text-gray-400">{college.description}</p>
              <p className="mt-2 text-gray-500 text-sm">
                <i className="fas fa-map-marker-alt mr-2 text-orange-400"></i>
                Location: {college.location}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-gray-900 py-16 px-6 border-t border-gray-800">
        <h2 className="text-4xl font-extrabold text-white mb-8 text-center">
          Trusted <span className="text-orange-400">Partners</span>
        </h2>
        <p className="text-center max-w-3xl mx-auto text-gray-400 text-lg">
          These institutions ensure that CIPHER is a reliable platform for
          certificate verification. Students, employers, and university admins
          can trust the process, knowing these colleges maintain the integrity
          of their academic records.
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default OurColleges;