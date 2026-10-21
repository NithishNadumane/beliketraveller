// app/page.js
"use client"
import Link from "next/link";
import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"
import Middle1 from "./components/Middle1";
export default function HomePage() {
  return (<>
   
    <main >
      <Navbar/>
      <Middle1/>
      
      {/* Highlights Grid */}
      <section className="py-16 px-6 md:px-12 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Start Your Journey
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">  
        <a
  href="https://beliketravellerrecommendation.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
  className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition block"
>
  <img
    src="https://www.tripinnholiday.com/images/packages/pkg-01-002-02.jpg"
    alt="Travel Recommendation"
    className="w-full h-48 object-cover rounded-2xl mb-3"
  />

  <h3 className="text-xl font-semibold mb-2">
    Travel Recommendation
  </h3>

  <p>
    Discover personalized travel recommendations, destinations, and experiences.
  </p>
</a>

          <Link
            href="/editing"
            className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
          >
             <img src="https://retouchinglabs.com/wp-content/uploads/2023/11/travel-video-editing-service-retouchinglabs-737x628.jpg" alt="Editing Services" className="w-full h-48 object-cover rounded-lg mb-3"/>
            <h3 className="text-xl font-semibold mb-2">Editing Services</h3>
            <p>
                Professional photo and video editing to make your travel memories more
  beautiful and share-worthy.
            </p>
          </Link>
        <Link
  href="/travelreels"
  className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
>
  <img
    src="https://uploads-ssl.webflow.com/637b64a58832c57934e9f106/63f32a5b700f68706e5886f4_9-types-of-instagram-reels-to-attract-new-followers.png"
    className="w-full h-48 object-cover rounded-lg mb-3"
  />

  <h3 className="text-xl font-semibold mb-2">Travel Reels</h3>

  <p>
    Explore travel reels, discover amazing places, and share your travel experiences.
  </p>
</Link>

         
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-green-600 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to explore Karnataka?
        </h2>
        <Link
          href="/auth/signup"
          className="px-8 py-3 bg-white text-green-700 font-semibold rounded-xl shadow hover:bg-gray-100"
        >
          Join Be Like Traveller
        </Link>
      </section>
    </main>
    
  </>);
}
