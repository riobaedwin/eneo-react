import { motion } from "framer-motion";
import { 
  CircleDollarSign, 
  CalendarCheck, 
  Stethoscope, 
  GraduationCap, 
  Wrench, 
  CreditCard,
  HelpingHand,
  Briefcase
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Rent Collection",
    description: "Professional and hassle-free rent collection on behalf of landlords, ensuring consistent cash flow.",
    icon: CircleDollarSign,
    color: "bg-blue-500/10 text-blue-600"
  },
  {
    title: "Monthly Landlord Advance",
    description: "We offer full landlord advances by the 15th of every month, regardless of whether all tenants have paid.",
    icon: CalendarCheck,
    color: "bg-emerald-500/10 text-emerald-600"
  },
  {
    title: "Medical Emergency Advances",
    description: "Unexpected medical bills? We provide quick advances to cover healthcare costs for our property owners.",
    icon: Stethoscope,
    color: "bg-red-500/10 text-red-600"
  },
  {
    title: "School Fees Loans",
    description: "Prioritize education with our school fees loan facility, backed by your rental collection portfolio.",
    icon: GraduationCap,
    color: "bg-orange-500/10 text-orange-600"
  },
  {
    title: "Property Maintenance",
    description: "Comprehensive maintenance services to keep your properties in top condition and maintain high value.",
    icon: Wrench,
    color: "bg-slate-500/10 text-slate-600"
  },
  {
    title: "Loan Repayment Support",
    description: "Advances to help settle payments with banks, microfinances, and SACCOs to protect your credit score.",
    icon: CreditCard,
    color: "bg-purple-500/10 text-purple-600"
  },
  {
    title: "Chama Contributions",
    description: "Stay active in your investment groups with our advances specifically for Chama contributions.",
    icon: HelpingHand,
    color: "bg-amber-500/10 text-amber-600"
  },
  {
    title: "Business Loans",
    description: "Access liquidity for your other business ventures based on your established rental income track record.",
    icon: Briefcase,
    color: "bg-indigo-500/10 text-indigo-600"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm">Our Services</h2>
          <p className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Financial & Property Solutions
          </p>
          <p className="mt-4 text-lg text-slate-600">
            Eneo Capital Limited goes beyond basic management. We provide a safety net for landlords and high-quality living for tenants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-none shadow-md hover:shadow-lg transition-shadow bg-slate-50">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${service.color}`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl text-slate-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}