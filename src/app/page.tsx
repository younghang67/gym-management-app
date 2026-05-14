"use client";

import { useEffect, useState } from "react";
import { AllMemberships } from "@/types/membership";
import { publicService } from "@/services/public.service";
import Link from "next/link";

export default function Home() {
  const [memberships, setMemberships] = useState<AllMemberships[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMemberships = async () => {
      try {
        const data = await publicService.getAllMemberships();
        setMemberships(data.slice(0, 3));
      } catch (err) {
        setError("Failed to load memberships.");
      } finally {
        setLoading(false);
      }
    };

    fetchMemberships();
  }, []);

  if (loading) return <p className="text-zinc-500">Loading memberships...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <main>
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-extrabold tracking-wider uppercase text-zinc-900 flex items-center gap-2">
            <div className="w-4 h-4 bg-lime-500 rounded-sm"></div>
            Himalayan<span className="text-lime-500">Fitness</span>
          </a>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-zinc-600">
            <a href="#about" className="hover:text-lime-500 transition">
              About
            </a>
            <a href="#memberships" className="hover:text-lime-500 transition">
              Memberships
            </a>
            <a href="#testimonials" className="hover:text-lime-500 transition">
              Testimonials
            </a>
            <a href="#contact" className="hover:text-lime-500 transition">
              Contact
            </a>
          </div>
          <Link
            className="sm:px-12 px-4 py-3 flex items-center rounded-lg  bg-lime-500 text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 hover:bg-lime-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 shadow-sm "
            href="/login"
          >
            <span>Login</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 flex flex-col items-center justify-center min-h-screen text-center bg-white">
        {/* Highlights Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 text-xs font-semibold uppercase tracking-wider text-zinc-600">
          <span className="px-3 py-1 bg-zinc-50 border border-zinc-200 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime-500"></span> 24/7 Access
          </span>
          <span className="px-3 py-1 bg-zinc-50 border border-zinc-200 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime-500"></span> Certified Trainers
          </span>
          <span className="px-3 py-1 bg-zinc-50 border border-zinc-200 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime-500"></span> Modern Equipment
          </span>
          <span className="px-3 py-1 bg-zinc-50 border border-zinc-200 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime-500"></span> Group Classes
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl text-zinc-900">
          Transform Your Body.
          <br />
          <span className="text-lime-500">Build Your Strength.</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mb-10 leading-relaxed">
          Join Kathmandu’s premium fitness community with world-class equipment, certified trainers, and motivating group classes designed for every
          fitness level.
        </p>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-zinc-50 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-lime-600 font-bold tracking-wider uppercase text-sm mb-2">About Us</div>
            <h2 className="text-4xl font-extrabold mb-6 text-zinc-900">Himalayan Fitness Club</h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Himalayan Fitness Club is a modern fitness center dedicated to helping individuals achieve sustainable health and strength goals.
              Founded in 2018, our mission is to create a supportive environment where beginners and athletes train together with expert guidance.
            </p>
            <p className="text-zinc-600 leading-relaxed mb-8">
              We combine science-based training, high-quality equipment, and a strong community culture to deliver real results.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded border border-zinc-200 border-l-4 border-l-lime-500 shadow-sm">
                <h3 className="text-zinc-900 font-bold mb-2">Our Mission</h3>
                <p className="text-zinc-600 text-sm">To empower people to live stronger, healthier, and more confident lives through fitness.</p>
              </div>
              <div className="bg-white p-6 rounded border border-zinc-200 border-l-4 border-l-lime-500 shadow-sm">
                <h3 className="text-zinc-900 font-bold mb-2">Our Vision</h3>
                <p className="text-zinc-600 text-sm">To become Kathmandu’s most trusted fitness destination.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Facilities Card */}
            <div className="bg-white p-6 rounded border border-zinc-200 flex flex-col justify-center shadow-sm">
              <div className="w-10 h-10 bg-lime-100 text-lime-600 flex items-center justify-center rounded mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h4 className="font-bold text-zinc-900 mb-2">Top Facilities</h4>
              <ul className="text-zinc-600 text-sm space-y-2">
                <li>• Strength & Weight Zone</li>
                <li>• Cardio Area</li>
                <li>• Functional Space</li>
                <li>• Yoga & Group Studio</li>
                <li>• Locker & Showers</li>
              </ul>
            </div>
            {/* Trainers Card */}
            <div className="bg-white p-6 rounded border border-zinc-200 flex flex-col justify-center mt-8 shadow-sm">
              <div className="w-10 h-10 bg-lime-100 text-lime-600 flex items-center justify-center rounded mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  ></path>
                </svg>
              </div>
              <h4 className="font-bold text-zinc-900 mb-2">Expert Trainers</h4>
              <ul className="text-zinc-600 text-sm space-y-2">
                <li>• Certified PTs</li>
                <li>• Nutrition Guidance</li>
                <li>• Custom Workout Plans</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Membership & Pricing Section */}
      <section id="memberships" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-lime-600 font-bold tracking-wider uppercase text-sm mb-2">Pricing</div>
            <h2 className="text-4xl font-extrabold mb-4 text-zinc-900">Membership Plans</h2>
            <p className="text-zinc-600">Flexible options tailored for your fitness journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {memberships.map((membership) => {
              const features = membership.description
                .split(",")
                .map((f) => f.trim())
                .filter(Boolean);

              return (
                <div key={membership.id} className="bg-zinc-50 border border-zinc-200 rounded-lg p-8 flex flex-col shadow-sm">
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">{membership.name}</h3>
                  <div className="text-3xl font-extrabold text-lime-600 mb-6">
                    NPR {membership.price.toLocaleString()}{" "}
                    <span className="text-sm text-zinc-500 font-normal">/ {membership.durationDays} days</span>
                  </div>
                  <ul className="text-zinc-600 space-y-4 mb-8 flex-1">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <span className="text-lime-500 font-bold">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-zinc-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-lime-600 font-bold tracking-wider uppercase text-sm mb-2">Testimonials</div>
            <h2 className="text-4xl font-extrabold text-zinc-900">What Our Members Say</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded border border-zinc-200 shadow-sm">
              <div className="flex text-lime-500 mb-4 text-sm">★★★★★</div>
              <p className="text-zinc-600 italic mb-6">
                “The trainers are incredibly supportive. I lost 8 kg in 4 months and feel stronger than ever.”
              </p>
              <div className="font-bold text-zinc-900">— Suman K.</div>
            </div>
            <div className="bg-white p-6 rounded border border-zinc-200 shadow-sm">
              <div className="flex text-lime-500 mb-4 text-sm">★★★★★</div>
              <p className="text-zinc-600 italic mb-6">
                “Clean facility, modern equipment, and motivating environment. Best gym experience in Kathmandu.”
              </p>
              <div className="font-bold text-zinc-900">— Riya Shrestha</div>
            </div>
            <div className="bg-white p-6 rounded border border-zinc-200 shadow-sm">
              <div className="flex text-lime-500 mb-4 text-sm">★★★★★</div>
              <p className="text-zinc-600 italic mb-6">“Personal training sessions completely changed my fitness routine. Highly recommended!”</p>
              <div className="font-bold text-zinc-900">— Aakash Lama</div>
            </div>
            <div className="bg-white p-6 rounded border border-zinc-200 shadow-sm">
              <div className="flex text-lime-500 mb-4 text-sm">★★★★★</div>
              <p className="text-zinc-600 italic mb-6">“Group classes are fun and energetic. I actually look forward to working out now.”</p>
              <div className="font-bold text-zinc-900">— Nisha Gurung</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Footer Section */}
      <section id="contact" className="py-20 bg-white px-6 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 lg:gap-24">
          {/* Info */}
          <div>
            <a href="#" className="text-xl font-extrabold tracking-wider uppercase text-zinc-900 flex items-center gap-2 mb-6">
              <div className="w-4 h-4 bg-lime-500 rounded-sm"></div>
              Himalayan<span className="text-lime-500">Fitness</span>
            </a>
            <p className="text-zinc-600 mb-6">Kathmandu’s most trusted fitness destination. Start your journey with us today.</p>
            <p className="text-sm text-zinc-500 mt-4">@Himalayanfitnessclub</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-zinc-900 font-bold mb-6 uppercase tracking-wide">Contact Us</h4>
            <ul className="space-y-4 text-zinc-600">
              <li className="flex items-start gap-3">
                <span className="text-lime-500 mt-1">📍</span>
                <span>
                  Durbar Marg, Kathmandu, Nepal
                  <br />
                  <span className="text-sm text-zinc-500">Located near Durbar Marg Shopping Area with parking available.</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-lime-500">📞</span> +977 9800000000
              </li>
              <li className="flex items-center gap-3">
                <span className="text-lime-500">✉️</span> info@Himalayanfitnessclub.com
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-zinc-900 font-bold mb-6 uppercase tracking-wide">Opening Hours</h4>
            <ul className="space-y-3 text-zinc-600">
              <li className="flex justify-between border-b border-zinc-200 pb-2">
                <span>Monday - Friday</span>
                <span className="text-zinc-900 font-medium">6:00 AM – 9:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-zinc-200 pb-2">
                <span>Saturday - Sunday</span>
                <span className="text-zinc-900 font-medium">7:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-200 text-center text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} Himalayan Fitness Club. All rights reserved.
        </div>
      </section>
    </main>
  );
}
