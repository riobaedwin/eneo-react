import { motion } from "framer-motion";
import { Phone, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const teamMembers = [
  {
    name: "Chege",
    role: "Director",
    phone: "+254722607247",
    image: "https://i.pravatar.cc/150?u=chege"
  },
  {
    name: "Steve",
    role: "Operation Manager",
    phone: "+254701218594",
    image: "https://i.pravatar.cc/150?u=steve"
  },
  {
    name: "Tabitha Wamboi",
    role: "HR Manager",
    phone: "+254723360365",
    image: "https://i.pravatar.cc/150?u=tabitha"
  },
  {
    name: "Mary",
    role: "Receptionist",
    phone: "+25490215468",
    image: "https://i.pravatar.cc/150?u=mary"
  },
  {
    name: "Njugana",
    role: "Accountant",
    phone: "+254722462404",
    image: "https://i.pravatar.cc/150?u=njugana"
  },
  {
    name: "Edwin Rioba",
    role: "ICT Specialist",
    phone: "+254713127842",
    image: "https://i.pravatar.cc/150?u=edwin"
  },
  {
    name: "Douglas",
    role: "Field Officer",
    phone: "+254723643411",
    image: "https://i.pravatar.cc/150?u=douglas"
  },
  {
    name: "Bett",
    role: "Field Officer",
    phone: "+25422129218",
    image: "https://i.pravatar.cc/150?u=bett"
  },
  {
    name: "Nahason",
    role: "Field Officer",
    phone: "+254740116529",
    image: "https://i.pravatar.cc/150?u=nahason"
  },
  {
    name: "Barasa",
    role: "Field Officer",
    phone: "+254702317572",
    image: "https://i.pravatar.cc/150?u=barasa"
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm">Our Team</h2>
            <p className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Dedicated Professionals at Your Service
            </p>
            <p className="mt-4 text-lg text-slate-600">
              Meet the people who make Eneo Capital Limited a leader in Kenyan property management.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group text-center"
            >
              <Avatar className="w-24 h-24 mx-auto mb-4 ring-2 ring-emerald-500/20 group-hover:ring-emerald-500 transition-all">
                <AvatarImage src={member.image} alt={member.name} />
                <AvatarFallback className="bg-emerald-50 text-emerald-600">
                  <User className="w-10 h-10" />
                </AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-slate-900 truncate">{member.name}</h3>
              <p className="text-emerald-600 text-sm font-medium mb-4">{member.role}</p>
              <a 
                href={`tel:${member.phone}`}
                className="inline-flex items-center justify-center w-full py-2 bg-slate-50 rounded-lg text-slate-600 text-sm hover:bg-emerald-600 hover:text-white transition-colors"
              >
                <Phone className="w-3 h-3 mr-2" />
                {member.phone}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}