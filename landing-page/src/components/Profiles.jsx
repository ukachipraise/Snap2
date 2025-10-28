import React from "react";
import person1 from "../assets/person1.png";
import person2 from "../assets/person2.png";
import person3 from "../assets/person3.png";

const profiles = [
  { name: "Alice Johnson", role: "Designer", img: person1, bio: "Passionate about UI/UX design and creating beautiful interfaces." },
  { name: "Bob Smith", role: "Developer", img: person2, bio: "Full-stack developer with a love for React and Node.js." },
  { name: "Mike Lee", role: "Project Manager", img: person3, bio: "Ensures everything runs smoothly and deadlines are met." },
];

export default function Profile() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {profiles.map((person, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <img src={person.img} alt={person.name} className="w-32 h-32 mx-auto rounded-full object-cover mb-4" />
              <h3 className="text-xl font-semibold text-center">{person.name}</h3>
              <p className="text-gray-500 text-center mb-2">{person.role}</p>
              <p className="text-gray-600 text-center">{person.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
