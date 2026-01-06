import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";

const questions = [
  {
    id: "goal",
    question: "What is your primary goal?",
    options: [
      { value: "tax_optimization", label: "Tax Optimization", description: "Reduce my global tax burden legally" },
      { value: "travel_freedom", label: "Travel Freedom", description: "Visa-free access to more countries" },
      { value: "plan_b", label: "Plan B Security", description: "Have a backup in case of instability" },
      { value: "business", label: "Business Expansion", description: "Access new markets and opportunities" },
    ],
  },
  {
    id: "budget",
    question: "What is your investment budget?",
    options: [
      { value: "under_100k", label: "Under $100,000", description: "Entry-level programs" },
      { value: "100k_250k", label: "$100,000 - $250,000", description: "Mid-range options" },
      { value: "250k_500k", label: "$250,000 - $500,000", description: "Premium programs" },
      { value: "over_500k", label: "Over $500,000", description: "Elite programs" },
    ],
  },
  {
    id: "timeline",
    question: "How quickly do you need results?",
    options: [
      { value: "asap", label: "As soon as possible", description: "1-3 months" },
      { value: "6_months", label: "Within 6 months", description: "3-6 months" },
      { value: "1_year", label: "Within a year", description: "6-12 months" },
      { value: "flexible", label: "Flexible timeline", description: "No rush" },
    ],
  },
  {
    id: "family",
    question: "Who will be included in the application?",
    options: [
      { value: "self", label: "Just myself", description: "Individual application" },
      { value: "spouse", label: "Myself and spouse", description: "Couple application" },
      { value: "family", label: "Family with children", description: "Full family application" },
      { value: "extended", label: "Extended family", description: "Including parents" },
    ],
  },
  {
    id: "preference",
    question: "Which region interests you most?",
    options: [
      { value: "caribbean", label: "Caribbean", description: "Tropical lifestyle, tax benefits" },
      { value: "europe", label: "Europe", description: "EU access, cultural richness" },
      { value: "middle_east", label: "Middle East", description: "Business hub, tax-free" },
      { value: "no_preference", label: "No preference", description: "Open to all options" },
    ],
  },
];

const recommendations: Record<string, { programs: string[]; message: string }> = {
  tax_optimization: {
    programs: ["UAE Golden Visa", "Paraguay Residency", "Malta Citizenship"],
    message: "Based on your focus on tax optimization, we recommend jurisdictions with favorable tax regimes.",
  },
  travel_freedom: {
    programs: ["Malta Citizenship", "Turkey Citizenship", "Caribbean Citizenship"],
    message: "For maximum travel freedom, these programs offer the best visa-free access worldwide.",
  },
  plan_b: {
    programs: ["Caribbean Citizenship", "Vanuatu Citizenship", "Turkey Citizenship"],
    message: "These programs offer fast processing and strong security for your Plan B strategy.",
  },
  business: {
    programs: ["UAE Golden Visa", "Malta Citizenship", "Portugal Golden Visa"],
    message: "For business expansion, these programs offer access to major markets and favorable business environments.",
  },
};

export default function Quiz() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [email, setEmail] = useState("");
  const [showResults, setShowResults] = useState(false);

  const progress = ((currentStep + 1) / (questions.length + 1)) * 100;
  const currentQuestion = questions[currentStep];

  const submitMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("quiz_responses").insert({
        answers: answers,
        email: email || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setShowResults(true);
    },
    onError: () => {
      toast.error("Failed to save your results. Please try again.");
    },
  });

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setCurrentStep(questions.length); // Move to email step
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    submitMutation.mutate();
  };

  const getRecommendation = () => {
    const goal = answers.goal;
    return recommendations[goal] || recommendations.plan_b;
  };

  if (showResults) {
    const recommendation = getRecommendation();
    return (
      <Layout>
        <section className="min-h-[80vh] flex items-center py-24">
          <div className="container-tight">
            <div className="max-w-2xl mx-auto text-center">
              <div className="inline-flex p-4 rounded-full bg-success/10 text-success mb-6">
                <Sparkles className="h-8 w-8" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                Your Personalized Recommendations
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                {recommendation.message}
              </p>

              <div className="grid gap-4 mb-8">
                {recommendation.programs.map((program, index) => (
                  <div
                    key={program}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border text-left"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <span className="font-semibold">{program}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => navigate("/contact")}>
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/#programs")}>
                  Explore All Programs
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="min-h-[80vh] flex items-center py-24">
        <div className="container-tight">
          <div className="max-w-2xl mx-auto">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Question {Math.min(currentStep + 1, questions.length)} of {questions.length}</span>
                <span>{Math.round(progress)}% complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {currentStep < questions.length ? (
              /* Question */
              <div className="space-y-8">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                    {currentQuestion.question}
                  </h1>
                  <p className="text-muted-foreground">
                    Select the option that best describes your situation.
                  </p>
                </div>

                <div className="grid gap-3">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`w-full p-4 rounded-xl border text-left transition-all hover:border-primary ${
                        answers[currentQuestion.id] === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-secondary/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{option.label}</p>
                          <p className="text-sm text-muted-foreground">{option.description}</p>
                        </div>
                        {answers[currentQuestion.id] === option.value && (
                          <Check className="h-5 w-5 text-primary" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {currentStep > 0 && (
                  <Button variant="ghost" onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                )}
              </div>
            ) : (
              /* Email capture */
              <div className="space-y-8">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                    Almost there! Get your personalized results.
                  </h1>
                  <p className="text-muted-foreground">
                    Enter your email to receive your recommendations and a free consultation offer.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email (optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <Button
                    size="lg"
                    className="w-full"
                    onClick={handleSubmit}
                    disabled={submitMutation.isPending}
                  >
                    {submitMutation.isPending ? "Processing..." : "Get My Results"}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    className="w-full"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to questions
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
