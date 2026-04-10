import { useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { Shield, Download, Headphones, Check, CreditCard, CheckCircle2, ArrowLeft } from "lucide-react"
import { Header } from "../components/Header.jsx"
import { Footer } from "../components/Footer.jsx"
import "./Checkout.css"

const plans = {
  essencial: {
    name: "Essencial",
    price: "250",
    features: [
      "Dashboard basico",
      "Gestao de estoque",
      "Controle de funcionarios",
      "Agenda integrada",
      "Relatorios mensais",
    ],
  },
  profissional: {
    name: "Profissional",
    price: "600",
    features: [
      "Tudo do Essencial",
      "Dashboard avancado",
      "Gestao de transporte",
      "Relatorios em tempo real",
      "Suporte prioritario",
    ],
  },
  enterprise: {
    name: "Enterprise",
    price: "1.250",
    features: [
      "Tudo do Profissional",
      "Usuarios ilimitados",
      "API personalizada",
      "Gerente dedicado",
      "SLA garantido",
    ],
  },
}

export function CheckoutPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const planParam = searchParams.get("plano") || "profissional"
  
  const [selectedPlan, setSelectedPlan] = useState(planParam)
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    nome: "",
    empresa: "",
    email: "",
    telefone: "",
    cpfCnpj: "",
    numeroCartao: "",
    validade: "",
    cvv: "",
  })

  const currentPlan = plans[selectedPlan] || plans.profissional

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowSuccess(true)
  }

  const handleBackToHome = () => {
    navigate("/")
  }

  if (showSuccess) {
    return (
      <>
        <Header />
        <main className="checkout-main">
          <div className="checkout-success">
            <div className="success-icon">
              <CheckCircle2 className="h-16 w-16" />
            </div>
            <h1 className="success-title">Compra Realizada com Sucesso!</h1>
            <p className="success-desc">
              Obrigado por escolher a BitLayer! Voce adquiriu o plano <strong>{currentPlan.name}</strong>.
            </p>
            <div className="success-details">
              <div className="success-detail-item">
                <Download className="h-5 w-5" />
                <span>Download imediato do instalador</span>
              </div>
              <div className="success-detail-item">
                <Headphones className="h-5 w-5" />
                <span>Contato da equipe de suporte em ate 24h para auxiliar na instalacao</span>
              </div>
            </div>
            <p className="success-email">
              Um email de confirmacao foi enviado para <strong>{formData.email || "seu email"}</strong>
            </p>
            <button onClick={handleBackToHome} className="btn-primary success-btn">
              <ArrowLeft className="h-4 w-4" />
              Voltar para o Inicio
            </button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="checkout-main">
        <div className="checkout-container">
          {/* Security Banner */}
          <div className="security-banner">
            <div className="security-badge">
              <Shield className="h-5 w-5" />
              <div>
                <strong>Compra 100% Segura</strong>
                <span>Seus dados estao protegidos com criptografia SSL.</span>
              </div>
            </div>
            <div className="security-features">
              <div className="security-feature">
                <Download className="h-4 w-4" />
                <span>Download imediato</span>
              </div>
              <div className="security-feature">
                <Headphones className="h-4 w-4" />
                <span>Suporte incluso</span>
              </div>
            </div>
          </div>

          <div className="checkout-grid">
            {/* Checkout Form */}
            <div className="checkout-form-container">
              <div className="checkout-form-header">
                <CreditCard className="h-5 w-5" />
                <h2>Finalizar Compra</h2>
              </div>

              <form onSubmit={handleSubmit} className="checkout-form">
                {/* Plan Selection */}
                <div className="form-section">
                  <label className="form-label">Selecione seu plano</label>
                  <div className="plan-selector">
                    {Object.entries(plans).map(([key, plan]) => (
                      <button
                        key={key}
                        type="button"
                        className={`plan-option ${selectedPlan === key ? "plan-option--selected" : ""}`}
                        onClick={() => setSelectedPlan(key)}
                      >
                        <span className="plan-option-name">{plan.name}</span>
                        <span className="plan-option-price">R$ {plan.price}</span>
                        <span className="plan-option-period">/mes</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Company Data */}
                <div className="form-section">
                  <h3 className="form-section-title">Dados da Empresa</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Nome Completo</label>
                      <input
                        type="text"
                        name="nome"
                        value={formData.nome}
                        onChange={handleInputChange}
                        placeholder="Seu nome"
                        className="form-input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Nome da Empresa</label>
                      <input
                        type="text"
                        name="empresa"
                        value={formData.empresa}
                        onChange={handleInputChange}
                        placeholder="Sua empresa"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Email Corporativo</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@empresa.com"
                        className="form-input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Telefone/WhatsApp</label>
                      <input
                        type="tel"
                        name="telefone"
                        value={formData.telefone}
                        onChange={handleInputChange}
                        placeholder="(11) 99999-9999"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">CPF/CNPJ</label>
                    <input
                      type="text"
                      name="cpfCnpj"
                      value={formData.cpfCnpj}
                      onChange={handleInputChange}
                      placeholder="000.000.000-00 ou 00.000.000/0000-00"
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                {/* Card Data */}
                <div className="form-section">
                  <h3 className="form-section-title">
                    <CreditCard className="h-4 w-4" />
                    Dados do Cartao
                  </h3>
                  <div className="form-group">
                    <label className="form-label">Numero do Cartao</label>
                    <input
                      type="text"
                      name="numeroCartao"
                      value={formData.numeroCartao}
                      onChange={handleInputChange}
                      placeholder="0000 0000 0000 0000"
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Validade</label>
                      <input
                        type="text"
                        name="validade"
                        value={formData.validade}
                        onChange={handleInputChange}
                        placeholder="MM/AA"
                        className="form-input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                <button type="submit" className="checkout-submit">
                  <CreditCard className="h-4 w-4" />
                  Finalizar Pagamento - R$ {currentPlan.price}/mes
                </button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h3 className="summary-title">Resumo do Pedido</h3>
              
              <div className="summary-plan">
                <div className="summary-plan-icon">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="summary-plan-name">BitLayer {currentPlan.name}</h4>
                  <p className="summary-plan-type">Licenca Mensal</p>
                </div>
              </div>

              <ul className="summary-features">
                {currentPlan.features.map((feature) => (
                  <li key={feature} className="summary-feature">
                    <Check className="h-4 w-4" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="summary-pricing">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <span>R$ {currentPlan.price},00</span>
                </div>
                <div className="summary-line">
                  <span>Instalacao</span>
                  <span className="summary-free">Gratis</span>
                </div>
                <div className="summary-line">
                  <span>Suporte</span>
                  <span className="summary-included">Incluso</span>
                </div>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span className="summary-total-value">R$ {currentPlan.price},00/mes</span>
              </div>

              <div className="summary-after-payment">
                <h4>
                  <CreditCard className="h-4 w-4" />
                  Apos o Pagamento
                </h4>
                <div className="after-payment-item">
                  <Download className="h-4 w-4" />
                  <span>Download imediato do instalador</span>
                </div>
                <div className="after-payment-item">
                  <Headphones className="h-4 w-4" />
                  <span>Contato da equipe de suporte em ate 24h para auxiliar na instalacao</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
