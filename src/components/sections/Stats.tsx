import { motion } from "framer-motion";
import { Building2, Wallet, Users, Clock } from "lucide-react";

const stats = [
  {
    label: "Managed Properties",
    value: "94",
    icon: Building2,
    suffix: "+",
  },
  {
    label: "Portfolio Value",
    value: "8",
    icon: Wallet,
    suffix: "M+ KSH",
  },
  {
    label: "Years of Excellence",
    value: "4",
    icon: Clock,
    suffix: "+",
  },
  {
    label: "Satisfied Landlords",
    value: "100",
    icon: Users,
    suffix: "%",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-emerald-950 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-600/20 rounded-lg mb-4">
                <stat.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl md:text-5xl font-bold text-white">
                  {stat.value}
                </span>
                <span className="text-xl font-bold text-emerald-500">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-2 text-slate-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}