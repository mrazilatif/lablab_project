"use client"

import { Card } from "@/components/ui/card"
import { AlertTriangle, Shield, Phone, Clock } from "lucide-react"

export function MedicalDisclaimer() {
  return (
    <section className="py-20 px-4 bg-gradient-to-t from-muted/50 to-background">
      <div className="max-w-4xl mx-auto">
        <Card className="glass-card border-0 p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-destructive to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Important Medical Disclaimer</h2>
            <p className="text-lg text-muted-foreground text-balance">
              Please read this important information before using our service
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Not a Substitute for Professional Care</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This AI assistant provides general health information only and should not replace professional
                    medical advice, diagnosis, or treatment.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Emergency Situations</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    For medical emergencies, call 911 immediately. Do not use this service for urgent medical
                    conditions.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Always Consult Your Doctor</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Always seek the advice of your physician or qualified health provider with any questions about your
                    medical condition.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Limitation of Liability</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We are not liable for any decisions made based on information provided by this AI assistant.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-6 border border-border">
            <h4 className="font-semibold mb-3 text-center">Privacy & Security</h4>
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              Your conversations are encrypted and secure. We comply with HIPAA regulations to protect your health
              information. However, please avoid sharing sensitive personal details in this chat interface.
            </p>
          </div>

          <div className="text-center mt-8">
            <p className="text-xs text-muted-foreground">
              By using this service, you acknowledge that you have read and understood this disclaimer.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
