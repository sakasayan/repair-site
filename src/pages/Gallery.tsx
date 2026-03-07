import { useState } from "react";
import Layout from "../components/Layout";
import { Monitor, Laptop, HardDrive, Smartphone, Printer } from "lucide-react";

type Category = "all" | "pc" | "laptop" | "storage" | "mobile" | "other";

const categories: { id: Category; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "Все", icon: Monitor },
  { id: "pc", label: "ПК", icon: Monitor },
  { id: "laptop", label: "Ноутбуки", icon: Laptop },
  { id: "storage", label: "Накопители", icon: HardDrive },
  { id: "mobile", label: "Телефоны", icon: Smartphone },
  { id: "other", label: "Прочее", icon: Printer },
];

const works = [
  { id: 1, category: "pc" as Category, title: "Сборка игрового ПК", desc: "RTX 4070, Ryzen 7 7800X3D, 32GB RAM", color: "from-cyan-500/20 to-blue-600/20" },
  { id: 2, category: "laptop" as Category, title: "Замена матрицы ноутбука", desc: "Замена разбитого экрана на Dell XPS 15", color: "from-emerald-500/20 to-teal-600/20" },
  { id: 3, category: "pc" as Category, title: "Чистка и замена термопасты", desc: "Снижение температуры CPU на 20°C", color: "from-orange-500/20 to-red-600/20" },
  { id: 4, category: "storage" as Category, title: "Восстановление данных", desc: "Восстановление 500GB с повреждённого HDD", color: "from-purple-500/20 to-pink-600/20" },
  { id: 5, category: "mobile" as Category, title: "Замена экрана iPhone", desc: "Оригинальный OLED дисплей, калибровка", color: "from-yellow-500/20 to-orange-600/20" },
  { id: 6, category: "pc" as Category, title: "Апгрейд рабочей станции", desc: "Переход с HDD на NVMe SSD, добавление RAM", color: "from-blue-500/20 to-indigo-600/20" },
  { id: 7, category: "other" as Category, title: "Настройка сетевого оборудования", desc: "Роутер, NAS, принтер — всё в одной сети", color: "from-teal-500/20 to-cyan-600/20" },
  { id: 8, category: "laptop" as Category, title: "Ремонт клавиатуры MacBook", desc: "Замена butterfly-клавиатуры на новую", color: "from-rose-500/20 to-pink-600/20" },
  { id: 9, category: "storage" as Category, title: "Клонирование диска", desc: "Перенос системы на новый SSD без потерь", color: "from-sky-500/20 to-blue-600/20" },
];

const Gallery = () => {
  const [active, setActive] = useState<Category>("all");
  const filtered = active === "all" ? works : works.filter((w) => w.category === active);

  return (
    <Layout>
      <section className="container py-16 md:py-24">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3 font-display">
          Галерея <span className="text-gradient">работ</span>
        </h1>
        <p className="text-muted-foreground text-center mb-10 max-w-lg mx-auto">
          Примеры выполненных заказов по категориям
        </p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                active === cat.id
                  ? "bg-primary/15 text-primary glow-border"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              <cat.icon className="h-3.5 w-3.5" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((work) => (
            <div
              key={work.id}
              className="group rounded-xl overflow-hidden bg-gradient-card glow-border shadow-card hover:shadow-glow transition-all duration-300"
            >
              <div className={`h-40 bg-gradient-to-br ${work.color} flex items-center justify-center`}>
                <Monitor className="h-12 w-12 text-foreground/20 group-hover:text-foreground/30 transition-colors" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-sm font-bold mb-1">{work.title}</h3>
                <p className="text-xs text-muted-foreground">{work.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">Нет работ в этой категории</p>
        )}
      </section>
    </Layout>
  );
};

export default Gallery;
