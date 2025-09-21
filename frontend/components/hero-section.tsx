"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Shield, Clock, Users } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToChat = () => {
    document.getElementById("medical-chat")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl float-animation" />
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-secondary/10 rounded-full blur-xl float-animation"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-32 left-1/4 w-40 h-40 bg-accent/10 rounded-full blur-xl float-animation"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Main heading with staggered animation */}
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Professional Medical
            <br />
            <span className="text-foreground">Consultations</span>
          </h1>
        </div>

        <div
          className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
            Get instant access to AI-powered medical consultations. Secure, confidential, and available 24/7 to help
            with your health concerns.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            onClick={scrollToChat}
          >
            <Heart className="mr-2 h-5 w-5" />
            Start Consultation
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-lg px-8 py-6 border-2 hover:bg-card/50 transform hover:scale-105 transition-all duration-300 bg-transparent"
          >
            <Shield className="mr-2 h-5 w-5" />
            Learn More
          </Button>
        </div>

        {/* Trust indicators */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {[
            { icon: Shield, label: "HIPAA Compliant", desc: "Secure & Private" },
            { icon: Clock, label: "24/7 Available", desc: "Always Here" },
            { icon: Users, label: "10k+ Users", desc: "Trusted Platform" },
            { icon: Heart, label: "Expert Care", desc: "Professional Grade" },
          ].map((item, index) => (
            <Card key={index} className="p-6 glass-card hover:scale-105 transition-all duration-300 border-0">
              <item.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-sm text-foreground">{item.label}</h3>
              <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Medical imagery */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 opacity-5">
        <img
          src="/medical-stethoscope-and-heart-monitor-in-soft-blue.jpg"
          alt="Medical consultation illustration"
          className="w-full h-full object-contain"
        />
      </div>
    </section>
  )
}
