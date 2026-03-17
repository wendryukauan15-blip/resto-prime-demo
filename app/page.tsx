"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"

type Category = "Mais pedidos" | "Burgers" | "Pizzas" | "Combos" | "Bebidas"

type Product = {
  name: string
  description: string
  price: string
  image: string
  badge: string
  category: Exclude<Category, "Mais pedidos">
  featured?: boolean
  whatsappText?: string
}

type OpeningHours = {
  start: number
  end: number
}

const WHATSAPP_NUMBER = "5545999999999"

const openingHoursByDay: Record<number, OpeningHours> = {
  0: { start: 18, end: 24 }, // domingo
  1: { start: 18, end: 24 }, // segunda
  2: { start: 18, end: 24 }, // terça
  3: { start: 18, end: 24 }, // quarta
  4: { start: 18, end: 24 }, // quinta
  5: { start: 18, end: 1 },  // sexta
  6: { start: 18, end: 1 },  // sábado
}

const categories: Category[] = ["Mais pedidos", "Burgers", "Pizzas", "Combos", "Bebidas"]

const products: Product[] = [
  {
    name: "Burger Supreme",
    description: "Smash duplo, cheddar cremoso, bacon crocante e molho especial",
    price: "R$ 29,90",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1400&auto=format&fit=crop",
    badge: "Mais pedido",
    category: "Burgers",
    featured: true,
  },
  {
    name: "Pizza Premium",
    description: "Massa artesanal, borda dourada e cobertura generosa",
    price: "R$ 58,90",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1400&auto=format&fit=crop",
    badge: "Destaque da casa",
    category: "Pizzas",
    featured: true,
  },
  {
    name: "Combo da Casa",
    description: "Burger especial, fritas crocantes e bebida gelada",
    price: "R$ 37,90",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop",
    badge: "Combo campeão",
    category: "Combos",
    featured: true,
  },
  {
    name: "Cheeseburger Classic",
    description: "Pão brioche, burger suculento, queijo e molho da casa",
    price: "R$ 24,90",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1400&auto=format&fit=crop",
    badge: "Favorito",
    category: "Burgers",
  },
  {
    name: "Pizza Calabresa",
    description: "Molho artesanal, calabresa fatiada, cebola roxa e mussarela",
    price: "R$ 49,90",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1400&auto=format&fit=crop",
    badge: "Clássica",
    category: "Pizzas",
  },
  {
    name: "Combo Família",
    description: "2 burgers, fritas grandes e 2 bebidas geladas",
    price: "R$ 69,90",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop",
    badge: "Mais vendido",
    category: "Combos",
  },
  {
    name: "Refrigerante Lata",
    description: "Coca-Cola, Guaraná ou Sprite bem gelado",
    price: "R$ 6,90",
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=1400&auto=format&fit=crop",
    badge: "Gelado",
    category: "Bebidas",
  },
]

const benefits = [
  "Pedido rápido pelo WhatsApp",
  "Entrega em 20 a 35 min",
  "4,9 no Google com clientes satisfeitos",
]

function formatHour(hour: number) {
  if (hour === 24) return "00h"
  return `${String(hour).padStart(2, "0")}h`
}

function getRestaurantStatus(now: Date) {
  const currentDay = now.getDay()
  const currentHour = now.getHours() + now.getMinutes() / 60

  const todaySchedule = openingHoursByDay[currentDay]
  const previousDaySchedule = openingHoursByDay[(currentDay + 6) % 7]

  const isOpenToday =
    todaySchedule.end > todaySchedule.start
      ? currentHour >= todaySchedule.start && currentHour < todaySchedule.end
      : currentHour >= todaySchedule.start || currentHour < todaySchedule.end

  const isOpenFromPreviousDayOvernight =
    previousDaySchedule.end <= previousDaySchedule.start &&
    currentHour < previousDaySchedule.end

  const isOpen = isOpenToday || isOpenFromPreviousDayOvernight

  if (isOpen) {
    if (isOpenFromPreviousDayOvernight) {
      return {
        isOpen: true,
        label: "Aberto agora",
        helperText: `Fecha às ${formatHour(previousDaySchedule.end)}`,
      }
    }

    return {
      isOpen: true,
      label: "Aberto agora",
      helperText: `Fecha às ${formatHour(todaySchedule.end)}`,
    }
  }

  return {
    isOpen: false,
    label: "Fechado",
    helperText: `Abre às ${formatHour(todaySchedule.start)}`,
  }
}

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function getCategoryTitle(category: Category) {
  if (category === "Mais pedidos") return "Cardápio visual que dá fome"
  if (category === "Burgers") return "Burgers que vendem no olhar"
  if (category === "Pizzas") return "Pizzas com visual irresistível"
  if (category === "Combos") return "Combos pensados para vender mais"
  return "Bebidas para completar o pedido"
}

function getCategoryLabel(category: Category) {
  if (category === "Mais pedidos") return "Mais pedidos"
  return category
}

export default function RestaurantPremiumLayoutDemo() {
  const [now, setNow] = useState<Date | null>(null)
  const [activeCategory, setActiveCategory] = useState<Category>("Mais pedidos")

  useEffect(() => {
    setNow(new Date())

    const interval = setInterval(() => {
      setNow(new Date())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  const status = useMemo(() => {
    if (!now) {
      return {
        isOpen: true,
        label: "Aberto agora",
        helperText: "Verificando horário",
      }
    }

    return getRestaurantStatus(now)
  }, [now])

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Mais pedidos") {
      return products.filter((item) => item.featured)
    }

    return products.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const generalWhatsAppLink = buildWhatsAppLink(
    "Olá! Quero fazer um pedido pelo cardápio digital."
  )

  const comboWhatsAppLink = buildWhatsAppLink(
    "Olá! Quero esse combo da noite."
  )

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-[radial-gradient(circle_at_top,rgba(255,115,0,0.22),transparent_28%),radial-gradient(circle_at_bottom,rgba(239,68,68,0.16),transparent_22%),linear-gradient(180deg,#0c1020_0%,#050816_100%)] shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
        <section className="relative overflow-hidden px-4 pb-6 pt-4">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:22px_22px] opacity-20" />

          <div className="relative z-10 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 text-base font-black text-white shadow-[0_10px_35px_rgba(249,115,22,0.4)]">
                RP
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Restô Prime</p>
                <p className="text-xs text-white/55">Delivery premium</p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <button
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  status.isOpen
                    ? "border border-orange-400/30 bg-orange-500/15 text-orange-200"
                    : "border border-red-400/30 bg-red-500/15 text-red-200"
                }`}
              >
                {status.label}
              </button>

              <span className="text-[10px] text-white/45">{status.helperText}</span>
            </div>
          </div>

          <div className="relative z-10 mt-5 overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-2 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
            <div className="relative overflow-hidden rounded-[24px]">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1600&auto=format&fit=crop"
                alt="Hambúrguer premium"
                className="h-[330px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/35 to-transparent" />

              <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                <div className="rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xl">
                  ⭐ 4,9 • +1.284 avaliações
                </div>
                <div className="rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xl">
                  🚀 20–35 min
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/15 px-3 py-1 text-[11px] font-semibold text-orange-200 backdrop-blur-xl">
                  <span className="h-2 w-2 rounded-full bg-orange-400" />
                  Layout premium para vender mais pedidos
                </div>

                <h1 className="mt-3 text-[2.35rem] font-black leading-[0.95] tracking-[-0.04em] text-white">
                  Os melhores
                  <span className="block bg-gradient-to-r from-orange-300 via-orange-400 to-red-400 bg-clip-text text-transparent">
                    lanches da cidade
                  </span>
                </h1>

                <p className="mt-3 max-w-[95%] text-sm leading-6 text-white/72">
                  Visual forte, cardápio simples e pedido direto no WhatsApp para o cliente decidir rápido.
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-[22px] bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-4 text-center text-sm font-bold text-white shadow-[0_18px_45px_rgba(34,197,94,0.35)]"
            >
              Pedir no WhatsApp
            </a>

            <Link
              href="/cardapio"
              className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4 text-center text-sm font-bold text-white/90 backdrop-blur-xl"
            >
              Ver cardápio
            </Link>
          </div>
        </section>

        <section className="px-4 pb-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              ["+2.400", "pedidos entregues"],
              ["4,9 ★", "nota média"],
              ["Top 1", "mais pedidos"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl"
              >
                <div className="text-xl font-black text-white">{value}</div>
                <div className="mt-1 text-[11px] leading-4 text-white/55">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sticky top-0 z-20 border-y border-white/10 bg-[#08101f]/85 px-4 py-3 backdrop-blur-2xl">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => {
              const isActive = activeCategory === item

              return (
                <button
                  key={item}
                  onClick={() => setActiveCategory(item)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-[0_8px_24px_rgba(249,115,22,0.28)]"
                      : "border border-white/10 bg-white/5 text-white/68"
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </section>

        <section className="px-4 pb-4 pt-5">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-orange-300/85">
                {getCategoryLabel(activeCategory)}
              </p>
              <h2 className="mt-2 text-2xl font-black leading-tight text-white">
                {getCategoryTitle(activeCategory)}
              </h2>
            </div>

            <Link href="/cardapio" className="text-xs font-semibold text-orange-300">
              Ver tudo
            </Link>
          </div>

          <div className="space-y-4">
            {filteredProducts.map((item) => {
              const itemWhatsAppLink = buildWhatsAppLink(
                item.whatsappText || `Olá! Quero pedir o item ${item.name}.`
              )

              return (
                <article
                  key={item.name}
                  className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
                >
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="h-52 w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

                    <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xl">
                      {item.badge}
                    </div>

                    <div className="absolute bottom-4 right-4 rounded-2xl bg-white px-4 py-2 text-sm font-black text-[#0b1220] shadow-lg">
                      {item.price}
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-white">{item.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-white/62">{item.description}</p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <Link
                        href="/cardapio"
                        className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-semibold text-white/85"
                      >
                        Ver detalhes
                      </Link>

                      <a
                        href={itemWhatsAppLink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-[18px] bg-gradient-to-r from-orange-400 to-red-500 px-4 py-3 text-center text-sm font-bold text-white shadow-[0_15px_35px_rgba(249,115,22,0.28)]"
                      >
                        Pedir agora
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="px-4 pb-4">
          <div className="overflow-hidden rounded-[30px] border border-orange-400/15 bg-[linear-gradient(145deg,rgba(249,115,22,0.14),rgba(239,68,68,0.06))] p-5 shadow-[0_20px_55px_rgba(249,115,22,0.12)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-orange-200/85">
              Oferta destaque
            </p>

            <div className="mt-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-black leading-tight text-white">Combo da noite</h3>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  Burger especial + fritas crocantes + bebida gelada para aumentar ticket e conversão.
                </p>
              </div>

              <div className="rounded-[20px] bg-white px-4 py-3 text-center shadow-lg">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#111827]/50">
                  Hoje
                </div>
                <div className="text-lg font-black text-[#0b1220]">R$ 34,90</div>
              </div>
            </div>

            <a
              href={comboWhatsAppLink}
              target="_blank"
              rel="noreferrer"
              className="mt-5 block w-full rounded-[22px] bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-4 text-center text-sm font-bold text-white shadow-[0_18px_45px_rgba(34,197,94,0.32)]"
            >
              Quero esse combo no WhatsApp
            </a>
          </div>
        </section>

        <section className="px-4 pb-4">
          <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-orange-300/85">
              Por que funciona
            </p>

            <h3 className="mt-2 text-2xl font-black leading-tight text-white">
              Feito para o cliente abrir e pedir rápido
            </h3>

            <div className="mt-4 space-y-3">
              {benefits.map((line) => (
                <div
                  key={line}
                  className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-[#0b1220] px-4 py-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-sm font-black text-white">
                    ✓
                  </div>
                  <span className="text-sm text-white/82">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-24">
          <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-orange-300/85">
              Localização e horário
            </p>

            <div className="mt-3 rounded-[24px] border border-white/10 bg-[#0b1220] p-4">
              <div className="aspect-[16/10] rounded-[18px] bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.3),transparent_35%),linear-gradient(180deg,#161f33_0%,#0b1220_100%)]" />

              <div className="mt-4">
                <h4 className="text-base font-bold text-white">Av. Principal, 245 — Centro</h4>
                <p className="mt-1 text-sm text-white/62">
                  Seg a Qui • 18h às 00h
                  <br />
                  Sex e Sáb • 18h à 01h
                  <br />
                  Dom • 18h às 00h • Delivery e retirada
                </p>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="mt-4 block w-full rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-semibold text-white/88"
              >
                Abrir no mapa
              </a>
            </div>
          </div>
        </section>

        <div className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2 px-4">
          <div className="rounded-[26px] border border-white/10 bg-[#0b1220]/92 p-3 shadow-[0_22px_55px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noreferrer"
              className="block w-full rounded-[20px] bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-4 text-center text-sm font-black text-white shadow-[0_18px_45px_rgba(34,197,94,0.35)]"
            >
              Fazer pedido agora no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}