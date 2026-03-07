import Layout from "../components/Layout";
import { Monitor, Cpu, HardDrive, Wifi, Shield, Code, Wrench, Zap } from "lucide-react";

const skillGroups = [
  {
    title: "Аппаратное обеспечение",
    skills: [
      { name: "Диагностика неисправностей", level: 95, icon: Wrench },
      { name: "Сборка и модернизация ПК", level: 90, icon: Cpu },
      { name: "Ремонт ноутбуков", level: 85, icon: Monitor },
      { name: "Пайка и микроэлектроника", level: 75, icon: Zap },
    ],
  },
  {
    title: "Программное обеспечение",
    skills: [
      { name: "Установка и настройка ОС", level: 95, icon: Code },
      { name: "Удаление вирусов", level: 90, icon: Shield },
      { name: "Восстановление данных", level: 80, icon: HardDrive },
      { name: "Настройка серверов", level: 70, icon: Code },
    ],
  },
  {
    title: "Сети и периферия",
    skills: [
      { name: "Настройка сетей Wi-Fi", level: 90, icon: Wifi },
      { name: "Видеонаблюдение", level: 75, icon: Monitor },
      { name: "Настройка принтеров/МФУ", level: 85, icon: Monitor },
      { name: "Умный дом", level: 65, icon: Zap },
    ],
  },
];

const Skills = () => (
  <Layout>
    <section className="container py-16 md:py-24">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-3 font-display">
        Наши <span className="text-gradient">навыки</span>
      </h1>
      <p className="text-muted-foreground text-center mb-14 max-w-lg mx-auto">
        Многолетний опыт работы с компьютерной техникой
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl bg-gradient-card glow-border shadow-card p-6"
          >
            <h2 className="font-display text-sm font-bold text-primary mb-6">{group.title}</h2>
            <div className="space-y-5">
              {group.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <skill.icon className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-sm font-medium">{skill.name}</span>
                    </div>
                    <span className="text-xs font-display text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-primary transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
        {[
          { value: "500+", label: "Выполненных заказов" },
          { value: "8", label: "Лет опыта" },
          { value: "98%", label: "Довольных клиентов" },
          { value: "24ч", label: "Среднее время ремонта" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="text-center p-6 rounded-xl bg-gradient-card glow-border shadow-card"
          >
            <div className="text-2xl md:text-3xl font-bold font-display text-gradient mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default Skills;
