import { useState } from "react";
import Layout from "../components/Layout";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { toast } from "sonner";

const contactInfo = [
  { icon: Phone, label: "Телефон", value: "+7 (999) 123-45-67" },
  { icon: Mail, label: "Email", value: "info@techfix.ru" },
  { icon: MapPin, label: "Адрес", value: "г. Москва, ул. Примерная, д. 10" },
  { icon: Clock, label: "Часы работы", value: "Пн-Сб: 9:00 — 20:00" },
];

const Contacts = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Заявка отправлена! Мы свяжемся с вами в ближайшее время.");
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <Layout>
      <section className="container py-16 md:py-24">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3 font-display">
          <span className="text-gradient">Контакты</span>
        </h1>
        <p className="text-muted-foreground text-center mb-14 max-w-lg mx-auto">
          Свяжитесь с нами удобным способом
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-xl bg-gradient-card glow-border shadow-card"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                  <p className="text-sm font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-gradient-card glow-border shadow-card p-6 md:p-8 space-y-5"
          >
            <h2 className="font-display text-sm font-bold text-primary mb-2">Оставить заявку</h2>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Имя</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Ваше имя"
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Телефон</label>
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="+7 (___) ___-__-__"
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Сообщение</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                placeholder="Опишите проблему или задачу..."
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-glow hover:opacity-90 transition-opacity"
            >
              <Send className="h-4 w-4" /> Отправить заявку
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Contacts;
