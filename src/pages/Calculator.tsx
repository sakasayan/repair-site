import { useState, useMemo } from "react";
import Layout from "../components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Monitor, Laptop, HardDrive, Wifi, Shield, Cpu, Check } from "lucide-react";

interface ServiceOption {
  id: string;
  name: string;
  price: number;
}

interface ServiceCategory {
  id: string;
  title: string;
  icon: React.ElementType;
  options: ServiceOption[];
}

const serviceCategories: ServiceCategory[] = [
  {
    id: "pc-repair",
    title: "Ремонт ПК",
    icon: Monitor,
    options: [
      { id: "pc-diag", name: "Диагностика неисправности", price: 500 },
      { id: "pc-psu", name: "Замена блока питания", price: 1500 },
      { id: "pc-mb", name: "Замена материнской платы", price: 3000 },
      { id: "pc-cool", name: "Замена системы охлаждения", price: 1200 },
      { id: "pc-clean", name: "Чистка от пыли + термопаста", price: 1500 },
    ],
  },
  {
    id: "laptop-repair",
    title: "Ремонт ноутбуков",
    icon: Laptop,
    options: [
      { id: "lp-diag", name: "Диагностика ноутбука", price: 500 },
      { id: "lp-screen", name: "Замена матрицы (экрана)", price: 5000 },
      { id: "lp-kb", name: "Замена клавиатуры", price: 2500 },
      { id: "lp-bat", name: "Замена аккумулятора", price: 2000 },
      { id: "lp-clean", name: "Чистка + замена термопасты", price: 2000 },
    ],
  },
  {
    id: "software",
    title: "Настройка ПО",
    icon: Shield,
    options: [
      { id: "sw-os", name: "Установка Windows / Linux", price: 1500 },
      { id: "sw-drivers", name: "Установка драйверов", price: 500 },
      { id: "sw-office", name: "Установка офисного пакета", price: 500 },
      { id: "sw-antivirus", name: "Установка антивируса + чистка", price: 1000 },
      { id: "sw-optimize", name: "Оптимизация системы", price: 1000 },
    ],
  },
  {
    id: "upgrade",
    title: "Апгрейд и сборка",
    icon: Cpu,
    options: [
      { id: "up-ram", name: "Добавление / замена RAM", price: 500 },
      { id: "up-ssd", name: "Установка SSD + перенос системы", price: 2000 },
      { id: "up-gpu", name: "Установка видеокарты", price: 1000 },
      { id: "up-build", name: "Сборка ПК под ключ (работа)", price: 3000 },
      { id: "up-consult", name: "Подбор комплектующих", price: 1000 },
    ],
  },
  {
    id: "network",
    title: "Сети и периферия",
    icon: Wifi,
    options: [
      { id: "net-wifi", name: "Настройка Wi-Fi роутера", price: 800 },
      { id: "net-lan", name: "Прокладка локальной сети", price: 2000 },
      { id: "net-printer", name: "Подключение принтера / МФУ", price: 500 },
      { id: "net-nas", name: "Настройка NAS хранилища", price: 2500 },
      { id: "net-cam", name: "Установка видеонаблюдения", price: 5000 },
    ],
  },
  {
    id: "data",
    title: "Данные и накопители",
    icon: HardDrive,
    options: [
      { id: "dt-recover", name: "Восстановление данных (HDD)", price: 3000 },
      { id: "dt-recover-ssd", name: "Восстановление данных (SSD)", price: 4000 },
      { id: "dt-clone", name: "Клонирование диска", price: 1500 },
      { id: "dt-backup", name: "Настройка автобекапа", price: 1500 },
      { id: "dt-encrypt", name: "Шифрование диска", price: 1000 },
    ],
  },
];

const Calculator = () => {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const total = useMemo(() => {
    let sum = 0;
    serviceCategories.forEach((cat) =>
      cat.options.forEach((opt) => {
        if (selected.has(opt.id)) sum += opt.price;
      })
    );
    return sum;
  }, [selected]);

  const selectedCount = selected.size;

  return (
    <Layout>
      <section className="container py-16 md:py-24">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3 font-display">
          <span className="text-gradient">Калькулятор</span> стоимости
        </h1>
        <p className="text-muted-foreground text-center mb-14 max-w-lg mx-auto">
          Выберите необходимые услуги для расчёта примерной стоимости
        </p>

        <div className="max-w-3xl mx-auto">
          <Accordion type="multiple" className="space-y-3">
            {serviceCategories.map((cat) => {
              const catSelected = cat.options.filter((o) => selected.has(o.id)).length;
              return (
                <AccordionItem
                  key={cat.id}
                  value={cat.id}
                  className="rounded-xl bg-gradient-card glow-border shadow-card border-none overflow-hidden"
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-secondary/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <cat.icon className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-display text-sm font-bold">{cat.title}</span>
                      {catSelected > 0 && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary font-display">
                          {catSelected}
                        </span>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="space-y-1.5 pt-2">
                      {cat.options.map((opt) => {
                        const isSelected = selected.has(opt.id);
                        return (
                          <button
                            key={opt.id}
                            onClick={() => toggle(opt.id)}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all ${
                              isSelected
                                ? "bg-primary/10 glow-border text-foreground"
                                : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                                  isSelected
                                    ? "bg-primary border-primary"
                                    : "border-border"
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                              </div>
                              <span>{opt.name}</span>
                            </div>
                            <span className="font-display text-xs">
                              {opt.price.toLocaleString("ru-RU")} ₽
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          {/* Total */}
          <div className="mt-8 rounded-xl bg-gradient-card glow-border shadow-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Выбрано услуг: <span className="text-primary font-display">{selectedCount}</span>
              </p>
              <p className="text-2xl font-bold font-display text-gradient">
                {total.toLocaleString("ru-RU")} ₽
              </p>
            </div>
            <button
              disabled={selectedCount === 0}
              className="px-8 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-glow hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() =>
                window.location.href = "/contacts"
              }
            >
              Оставить заявку
            </button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-4">
            * Указаны ориентировочные цены. Точная стоимость определяется после диагностики.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Calculator;
