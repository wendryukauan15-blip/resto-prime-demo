"use client"

import Link from "next/link"
import { useMemo, useState } from "react"

type Category = "Todos" | "Burgers" | "Pizzas" | "Combos" | "Bebidas"
type PaymentMethod = "Pix" | "Dinheiro" | "Cartão na entrega"

type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  badge: string
  category: Exclude<Category, "Todos">
}

type CartItem = Product & {
  quantity: number
}

const WHATSAPP_NUMBER = "5545999999999"

const categories: Category[] = ["Todos", "Burgers", "Pizzas", "Combos", "Bebidas"]

const products: Product[] = [
  {
    id: "burger-supreme",
    name: "Burger Supreme",
    description: "Smash duplo, cheddar cremoso, bacon crocante e molho especial",
    price: 29.9,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1400&auto=format&fit=crop",
    badge: "Mais pedido",
    category: "Burgers",
  },
  {
    id: "cheeseburger-classic",
    name: "Cheeseburger Classic",
    description: "Pão brioche, burger suculento, queijo derretido e molho da casa",
    price: 24.9,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1400&auto=format&fit=crop",
    badge: "Favorito",
    category: "Burgers",
  },
  {
    id: "burger-bacon-fire",
    name: "Burger Bacon Fire",
    description: "Hambúrguer artesanal, bacon crocante, cebola crispy e cheddar",
    price: 31.9,
    image:
      "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=1400&auto=format&fit=crop",
    badge: "Especial",
    category: "Burgers",
  },
  {
    id: "pizza-premium",
    name: "Pizza Premium",
    description: "Massa artesanal, borda dourada e cobertura generosa",
    price: 58.9,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1400&auto=format&fit=crop",
    badge: "Destaque da casa",
    category: "Pizzas",
  },
  {
    id: "pizza-calabresa",
    name: "Pizza Calabresa",
    description: "Molho artesanal, calabresa fatiada, cebola roxa e mussarela",
    price: 49.9,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1400&auto=format&fit=crop",
    badge: "Clássica",
    category: "Pizzas",
  },
  {
    id: "pizza-frango",
    name: "Pizza Frango com Catupiry",
    description: "Frango temperado, muito catupiry e massa leve",
    price: 54.9,
    image:
      "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=1400&auto=format&fit=crop",
    badge: "Campeã",
    category: "Pizzas",
  },
  {
    id: "combo-casa",
    name: "Combo da Casa",
    description: "Burger especial, fritas crocantes e bebida gelada",
    price: 37.9,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop",
    badge: "Combo campeão",
    category: "Combos",
  },
  {
    id: "combo-familia",
    name: "Combo Família",
    description: "2 burgers, fritas grandes e 2 bebidas geladas",
    price: 69.9,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop",
    badge: "Mais vendido",
    category: "Combos",
  },
  {
    id: "combo-pizza-refri",
    name: "Combo Pizza + Refri",
    description: "Pizza grande + refrigerante 2L para compartilhar",
    price: 64.9,
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=1400&auto=format&fit=crop",
    badge: "Oferta",
    category: "Combos",
  },
  {
    id: "refrigerante-lata",
    name: "Refrigerante Lata",
    description: "Coca-Cola, Guaraná ou Sprite bem gelado",
    price: 6.9,
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=1400&auto=format&fit=crop",
    badge: "Gelado",
    category: "Bebidas",
  },
  {
    id: "suco-natural",
    name: "Suco Natural",
    description: "Laranja, limão ou maracujá feito na hora",
    price: 8.9,
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=1400&auto=format&fit=crop",
    badge: "Natural",
    category: "Bebidas",
  },
  {
    id: "milk-shake",
    name: "Milk Shake",
    description: "Chocolate, morango ou baunilha cremoso",
    price: 14.9,
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1400&auto=format&fit=crop",
    badge: "Doce favorito",
    category: "Bebidas",
  },
]

function formatPrice(price: number) {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export default function CardapioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("Todos")
  const [search, setSearch] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const [customerName, setCustomerName] = useState("")
  const [customerAddress, setCustomerAddress] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Pix")
  const [notes, setNotes] = useState("")

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return products.filter((item) => {
      const matchesCategory =
        activeCategory === "Todos" || item.category === activeCategory

      const matchesSearch =
        !normalizedSearch ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.description.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch)

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  const cartItemsCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  )

  const cartTotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  )

  function addToCart(product: Product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id)

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { ...product, quantity: 1 }]
    })

    setIsCartOpen(true)
  }

  function increaseQuantity(productId: string) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  function decreaseQuantity(productId: string) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  function removeFromCart(productId: string) {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  function handleBuyNow(product: Product) {
    const message =
      `Olá! Quero fazer este pedido:%0A%0A` +
      `- 1x ${product.name} — ${formatPrice(product.price)}%0A%0A` +
      `Nome: %0AEndereço: %0APagamento: %0AObservação:`

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank")
  }

  function handleFinishOrder() {
    if (cart.length === 0) return

    const orderLines = cart
      .map(
        (item) =>
          `- ${item.quantity}x ${item.name} — ${formatPrice(
            item.price * item.quantity
          )}`
      )
      .join("\n")

    const finalMessage = `Olá! Quero fazer este pedido:

${orderLines}

Total: ${formatPrice(cartTotal)}

Nome: ${customerName || "Não informado"}
Endereço: ${customerAddress || "Não informado"}
Pagamento: ${paymentMethod}
Observação: ${notes || "Sem observações"}`

    window.open(buildWhatsAppLink(finalMessage), "_blank")
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-[radial-gradient(circle_at_top,rgba(255,115,0,0.22),transparent_28%),radial-gradient(circle_at_bottom,rgba(239,68,68,0.16),transparent_22%),linear-gradient(180deg,#0c1020_0%,#050816_100%)] shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
        <section className="relative overflow-hidden px-4 pb-5 pt-4">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:22px_22px] opacity-20" />

          <div className="relative z-10 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 text-base font-black text-white shadow-[0_10px_35px_rgba(249,115,22,0.4)]"
              >
                ←
              </Link>

              <div>
                <p className="text-sm font-semibold text-white">Cardápio completo</p>
                <p className="text-xs text-white/55">Monte seu pedido</p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1.5 text-xs font-semibold text-orange-200"
            >
              {cartItemsCount} itens
            </button>
          </div>

          <div className="relative z-10 mt-4 rounded-[28px] border border-white/10 bg-white/5 p-3 backdrop-blur-xl">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar burger, pizza, combo..."
              className="w-full rounded-[20px] border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
            />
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

        <section className="px-4 pb-28 pt-5">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-orange-300/85">
                Cardápio
              </p>
              <h1 className="mt-2 text-2xl font-black leading-tight text-white">
                Escolha seu pedido
              </h1>
            </div>

            <Link href="/" className="text-xs font-semibold text-orange-300">
              Voltar
            </Link>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
              <p className="text-base font-bold text-white">Nenhum item encontrado</p>
              <p className="mt-2 text-sm text-white/60">
                Tente buscar por outro nome ou mudar a categoria.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-52 w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

                    <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xl">
                      {item.badge}
                    </div>

                    <div className="absolute bottom-4 right-4 rounded-2xl bg-white px-4 py-2 text-sm font-black text-[#0b1220] shadow-lg">
                      {formatPrice(item.price)}
                    </div>
                  </div>

                  <div className="p-4">
                    <div>
                      <div className="mb-2 inline-flex rounded-full border border-white/10 bg-[#0b1220] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white/55">
                        {item.category}
                      </div>

                      <h3 className="text-lg font-bold text-white">{item.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-white/62">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <button
                        onClick={() => addToCart(item)}
                        className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/85"
                      >
                        Adicionar
                      </button>

                      <button
                        onClick={() => handleBuyNow(item)}
                        className="rounded-[18px] bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-[0_15px_35px_rgba(34,197,94,0.28)]"
                      >
                        Pedir agora
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {isCartOpen && (
          <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm">
            <div className="absolute bottom-0 left-1/2 w-full max-w-[430px] -translate-x-1/2 rounded-t-[32px] border border-white/10 bg-[#0b1220] p-4 shadow-[0_-20px_80px_rgba(0,0,0,0.45)]">
              <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-white/15" />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-orange-300/85">
                    Carrinho
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-white">
                    Finalizar pedido
                  </h2>
                </div>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80"
                >
                  Fechar
                </button>
              </div>

              <div className="mt-4 max-h-[28vh] space-y-3 overflow-y-auto pr-1">
                {cart.length === 0 ? (
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 text-center">
                    <p className="text-sm font-semibold text-white">
                      Seu carrinho está vazio
                    </p>
                    <p className="mt-1 text-xs text-white/55">
                      Adicione itens do cardápio para continuar.
                    </p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-bold text-white">{item.name}</h3>
                          <p className="mt-1 text-xs text-white/55">
                            {formatPrice(item.price)} cada
                          </p>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs font-semibold text-red-300"
                        >
                          Remover
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#08101f] text-white"
                          >
                            -
                          </button>

                          <div className="min-w-[36px] text-center text-sm font-bold text-white">
                            {item.quantity}
                          </div>

                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#08101f] text-white"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-sm font-black text-white">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 rounded-[24px] border border-white/10 bg-white/5 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-white/70">Total</span>
                  <span className="text-xl font-black text-white">
                    {formatPrice(cartTotal)}
                  </span>
                </div>

                <div className="space-y-3">
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full rounded-[18px] border border-white/10 bg-[#08101f] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
                  />

                  <input
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Seu endereço"
                    className="w-full rounded-[18px] border border-white/10 bg-[#08101f] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
                  />

                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as PaymentMethod)
                    }
                    className="w-full rounded-[18px] border border-white/10 bg-[#08101f] px-4 py-3 text-sm text-white outline-none"
                  >
                    <option>Pix</option>
                    <option>Dinheiro</option>
                    <option>Cartão na entrega</option>
                  </select>

                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Observação do pedido"
                    rows={3}
                    className="w-full resize-none rounded-[18px] border border-white/10 bg-[#08101f] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
                  />
                </div>

                <button
                  onClick={handleFinishOrder}
                  disabled={cart.length === 0}
                  className="mt-4 w-full rounded-[20px] bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-4 text-sm font-black text-white shadow-[0_18px_45px_rgba(34,197,94,0.35)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Finalizar no WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2 px-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full rounded-[26px] border border-white/10 bg-[#0b1220]/92 p-3 shadow-[0_22px_55px_rgba(0,0,0,0.38)] backdrop-blur-2xl"
          >
            <div className="rounded-[20px] bg-gradient-to-r from-orange-400 to-red-500 px-5 py-4 text-center text-sm font-black text-white shadow-[0_18px_45px_rgba(249,115,22,0.28)]">
              Carrinho • {cartItemsCount} {cartItemsCount === 1 ? "item" : "itens"} •{" "}
              {formatPrice(cartTotal)}
            </div>
          </button>
        </div>
      </div>
    </main>
  )
}