import { Link } from "react-router-dom";
import { Monitor, Wrench, Cpu, Shield, Zap, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";

const services = [
  { icon: Monitor, title: "Ремонт ПК", desc: "Диагностика и устранение неисправностей" },
  { icon: Cpu, title: "Сборка ПК", desc: "Подбор комплектующих и сборка под ключ" },
  { icon: Wrench, title: "Настройка ПО", desc: "Установка ОС, драйверов и программ" },
  { icon: Shield, title: "Чистка от вирусов", desc: "Удаление вредоносного ПО и защита" },
  { icon: Zap, title: "Апгрейд", desc: "Модернизация и повышение производительности" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-accent blur-[100px]" />
        </div>
        <div className="container relative py-24 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 glow-border text-primary text-xs font-display mb-6">
            <Zap className="h-3 w-3" /> Быстро • Качественно • Надёжно
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            Ремонт и настройка
            <br />
            <span className="text-gradient">вашей техники</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Профессиональный ремонт компьютеров, ноутбуков и другой техники.
            Быстрая диагностика, честные цены, гарантия на все работы.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/calculator"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-glow hover:opacity-90 transition-opacity"
            >
              Рассчитать стоимость <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contacts"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:bg-secondary/80 transition-colors"
            >
              Связаться с нами
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 font-display">
          Наши <span className="text-gradient">услуги</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
          Полный спектр услуг по обслуживанию компьютерной техники
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="group p-6 rounded-xl bg-gradient-card glow-border shadow-card hover:shadow-glow transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-sm font-bold mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <div className="rounded-2xl bg-gradient-card glow-border p-10 md:p-16 text-center shadow-card">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 font-display">
            Нужна помощь с техникой?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Оставьте заявку и мы свяжемся с вами в течение 30 минут
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-glow hover:opacity-90 transition-opacity"
          >
            Оставить заявку <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
