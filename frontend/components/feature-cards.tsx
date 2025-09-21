"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { MessageSquare, Brain, Lock, Zap, CheckCircle, Clock } from "lucide-react"

export function FeatureCards() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("features")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: MessageSquare,
      title: "Intelligent Chat Interface",
      description: "Advanced conversational AI that understands medical terminology and provides contextual responses.",
      gradient: "from-primary to-secondary",
    },
    {
      icon: Brain,
      title: "AI-Powered Diagnosis",
      description: "Sophisticated algorithms analyze symptoms and provide preliminary assessments with high accuracy.",
      gradient: "from-secondary to-accent",
    },
    {
      icon: Lock,
      title: "Complete Privacy",
      description: "End-to-end encryption ensures your medical information remains completely confidential.",
      gradient: "from-accent to-primary",
    },
    {
      icon: Zap,
      title: "Instant Responses",
      description: "Get immediate feedback on your health concerns without waiting for appointments.",
      gradient: "from-primary to-accent",
    },
    {
      icon: CheckCircle,
      title: "Verified Information",
      description: "All medical advice is based on peer-reviewed research and clinical guidelines.",
      gradient: "from-secondary to-primary",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access medical consultations anytime, anywhere, with our always-on platform.",
      gradient: "from-accent to-secondary",
    },
  ]

  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">Advanced Medical Technology</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            Experience the future of healthcare with our cutting-edge AI platform designed for medical professionals and
            patients alike.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`p-8 glass-card border-0 hover:scale-105 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 mb-6 mx-auto`}>
                <feature.icon className="w-full h-full text-white" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-4 text-balance">{feature.title}</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-balance">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
