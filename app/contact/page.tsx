import { PageHeader } from "@/components/ui/page-header";
import { MotionDiv } from "@/components/ui/motion";
import { Mail, Phone, MapPin, Clock, User, Building2, Send } from "lucide-react";

const contacts = [
  {
    title: "Treasury Sales",
    icon: User,
    contacts: [
      { name: "Andi Pratama", role: "Head of Treasury Sales", email: "andi.pratama@banksumut.co.id", phone: "+62 61 452 6701" },
      { name: "Rina Wijaya", role: "Senior Sales Dealer", email: "rina.wijaya@banksumut.co.id", phone: "+62 61 452 6702" },
    ],
  },
  {
    title: "Relationship Management",
    icon: Building2,
    contacts: [
      { name: "Budi Santoso", role: "Head of Corporate Treasury", email: "budi.santoso@banksumut.co.id", phone: "+62 61 452 6703" },
      { name: "Dewi Lestari", role: "Relationship Manager", email: "dewi.lestari@banksumut.co.id", phone: "+62 61 452 6704" },
    ],
  },
  {
    title: "Trading Desk",
    icon: Phone,
    contacts: [
      { name: "FX Trading Desk", role: "", email: "fx.desk@banksumut.co.id", phone: "+62 61 452 6710" },
      { name: "Bond Trading Desk", role: "", email: "bond.desk@banksumut.co.id", phone: "+62 61 452 6711" },
      { name: "Money Market Desk", role: "", email: "mm.desk@banksumut.co.id", phone: "+62 61 452 6712" },
    ],
  },
];

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with Bank Sumut Treasury Division for corporate treasury solutions and financial market services.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Contact Us"
          description="Our dedicated treasury team is ready to assist you with all your financial market and corporate treasury needs."
        />

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info */}
          <MotionDiv className="glass-card p-6">
            <h2 className="card-title mb-5">Get in Touch</h2>
            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: "treasury@banksumut.co.id" },
                { icon: Phone, label: "Phone", value: "+62 61 452 6700" },
                { icon: MapPin, label: "Address", value: "Jl. Imam Bonjol No.18, Medan 20152" },
                { icon: Clock, label: "Hours", value: "Mon - Fri, 8:00 AM - 5:00 PM WIB" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-gold-500" />
                  </div>
                  <div>
                    <div className="text-xs text-white/30 uppercase tracking-wider mb-0.5">{item.label}</div>
                    <div className="text-sm text-white/80">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </MotionDiv>

          {/* Contact Form */}
          <MotionDiv className="lg:col-span-2 glass-card p-6" delay={0.1}>
            <h2 className="card-title mb-5">Send Us a Message</h2>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.05] transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.05] transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Company / Institution</label>
                <input
                  type="text"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.05] transition-all"
                  placeholder="Your company"
                />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Subject</label>
                <select className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white text-sm focus:outline-none focus:border-gold-500/50 transition-all">
                  <option value="" className="bg-navy-900">Select a subject</option>
                  <option value="fx" className="bg-navy-900">Foreign Exchange</option>
                  <option value="bonds" className="bg-navy-900">Bonds & Fixed Income</option>
                  <option value="liquidity" className="bg-navy-900">Liquidity Management</option>
                  <option value="research" className="bg-navy-900">Research & Advisory</option>
                  <option value="other" className="bg-navy-900">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-gold-500/50 focus:bg-white/[0.05] transition-all resize-none"
                  placeholder="Tell us about your treasury needs..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-gold text-navy-950 font-semibold text-sm shadow-gold hover:shadow-gold-lg transition-all"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </MotionDiv>
        </div>

        {/* Contact Cards */}
        <div className="space-y-6">
          {contacts.map((section, si) => (
            <MotionDiv key={section.title} delay={si * 0.1} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-gold-soft flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-gold-500" />
                </div>
                <h2 className="text-lg font-bold text-white">{section.title}</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.contacts.map((contact) => (
                  <div key={contact.name} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <h3 className="text-sm font-semibold text-white mb-0.5">{contact.name}</h3>
                    {contact.role && <p className="text-xs text-white/40 mb-3">{contact.role}</p>}
                    <div className="space-y-1.5">
                      <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-xs text-white/50 hover:text-gold-500 transition-colors">
                        <Mail className="w-3 h-3" />
                        {contact.email}
                      </a>
                      <a href={`tel:${contact.phone}`} className="flex items-center gap-2 text-xs text-white/50 hover:text-gold-500 transition-colors">
                        <Phone className="w-3 h-3" />
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </div>
  );
}
