import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FAQS, STEPS } from "@/data/electionContent";

type Msg = {
  id: string;
  role: "bot" | "user";
  text: string;
  options?: { label: string; value: string }[];
};

type FlowState =
  | "intro"
  | "askAge"
  | "askRegistered"
  | "askEpic"
  | "askListed"
  | "askBooth"
  | "ready"
  | "free";

const greet = (): Msg => ({
  id: crypto.randomUUID(),
  role: "bot",
  text:
    "Namaste! 🙏 Main aapka Election Guide hoon — your friendly voting mentor. Let's check together if you are ready to vote. Shall we start?",
  options: [
    { label: "Yes, let's go! 🚀", value: "start" },
    { label: "Just exploring", value: "explore" },
  ],
});

export const ChatAssistant = () => {
  const [messages, setMessages] = useState<Msg[]>([greet()]);
  const [flow, setFlow] = useState<FlowState>("intro");
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const pushBot = (text: string, options?: Msg["options"]) => {
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "bot", text, options },
      ]);
      setTyping(false);
    }, 550);
  };

  const pushUser = (text: string) =>
    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", text },
    ]);

  const yesNo = [
    { label: "Haan ✅ Yes", value: "yes" },
    { label: "Nahi ❌ No", value: "no" },
  ];

  const handleOption = (value: string, label: string) => {
    pushUser(label);

    if (flow === "intro") {
      if (value === "start") {
        setFlow("askAge");
        pushBot("Great! First, kya aapki age 18 ya usse zyada hai?", yesNo);
      } else {
        setFlow("free");
        pushBot(
          "Cool! 😊 You can ask me anything — like 'What if my name is not in list?' or 'Can I vote without voter ID?'. Bas type kar do."
        );
      }
      return;
    }

    if (flow === "askAge") {
      if (value === "yes") {
        setFlow("askRegistered");
        pushBot("Perfect! 🎂 Kya aap voter list mein registered ho? (Form 6 bhara hai?)", yesNo);
      } else {
        setFlow("free");
        pushBot(
          "No worries! Aap abhi vote nahi kar sakte, but jaise hi 18 ho jao — turant Form 6 fill karo on voters.eci.gov.in. Tab tak election timeline check karo! 📅"
        );
      }
      return;
    }

    if (flow === "askRegistered") {
      if (value === "yes") {
        setFlow("askEpic");
        pushBot("Shabaash! 🎉 Kya aapke paas Voter ID (EPIC card) hai?", yesNo);
      } else {
        setFlow("free");
        pushBot(
          "Koi baat nahi! Yeh karo: 1) voters.eci.gov.in pe jao 2) Form 6 fill karo 3) Photo + age proof + address proof upload karo. Ho jayega in 7 days! 📝"
        );
      }
      return;
    }

    if (flow === "askEpic") {
      if (value === "yes") {
        setFlow("askListed");
        pushBot("Wah! 🪪 Aakhri check — kya aapne voter list mein apna naam verify kiya hai?", yesNo);
      } else {
        setFlow("askListed");
        pushBot(
          "No tension! Aap e-EPIC download kar sakte ho ECI website se. Ya Aadhaar/Passport/Driving License le ke jao — voting still possible hai. 👍 Naam verify kiya list mein?",
          yesNo
        );
      }
      return;
    }

    if (flow === "askListed") {
      if (value === "yes") {
        setFlow("askBooth");
        pushBot("Excellent! ✅ Aur polling booth ka address pata hai?", yesNo);
      } else {
        setFlow("askBooth");
        pushBot(
          "Quick fix: electoralsearch.eci.gov.in pe jao, EPIC ya naam daalo — ek second mein pata chal jayega. 🔍 Booth ka address pata hai?",
          yesNo
        );
      }
      return;
    }

    if (flow === "askBooth") {
      setFlow("ready");
      const score = value === "yes" ? 100 : 80;
      pushBot(
        `🎉 Bahut badhiya! Aap **${score}% ready** ho vote karne ke liye!\n\n${
          value === "yes"
            ? "Sab tick mark hai. Bas voting day ko jaldi pahuncho, photo ID le ke. Aapka vote — desh ka future! 🇮🇳"
            : "Booth address Voter Helpline App pe mil jayega. Voting day ko photo ID le ke jaldi pahunchna. Aapka vote — desh ka future! 🇮🇳"
        }\n\nAur kuch puchna hai? Niche checklist aur timeline bhi dekho! 👇`
      );
      return;
    }
  };

  const answerFreeText = (text: string) => {
    const q = text.toLowerCase();

    // Match against FAQs
    const faq = FAQS.find((f) => {
      const keywords = f.q.toLowerCase().split(" ").filter((w) => w.length > 4);
      return keywords.some((k) => q.includes(k));
    });
    if (faq) return faq.a;

    // Match against steps
    const step = STEPS.find((s) =>
      s.title.toLowerCase().split(" ").some((w) => w.length > 3 && q.includes(w.toLowerCase()))
    );
    if (step) return `${step.emoji} **${step.title}** — ${step.short}\n\n• ${step.details.join("\n• ")}`;

    if (q.includes("hello") || q.includes("hi") || q.includes("namaste"))
      return "Namaste! 🙏 Kaise help karun? Aap puchh sakte ho — registration, voter ID, booth, EVM, kuch bhi.";

    if (q.includes("evm"))
      return "🗳️ EVM = Electronic Voting Machine. Blue button dabao apne candidate ke naam ke saamne. VVPAT slip 7 seconds ke liye dikhegi — verify karo.";

    if (q.includes("nota"))
      return "NOTA = None Of The Above. Last button on EVM. Use it if no candidate is good enough — it's a valid democratic choice.";

    if (q.includes("age") || q.includes("18"))
      return "🎂 Voting age India mein 18 saal hai. 18+ ho? Turant Form 6 fill karo!";

    return "Hmm, mujhe poora samajh nahi aaya 🤔. Try asking like:\n• What if my name is not in list?\n• Can I vote without voter ID?\n• What is VVPAT?\n\nYa neeche **Doubt Solver** tab dekho — saare common sawal answers ke saath hain!";
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    pushUser(text);
    setInput("");
    setFlow("free");
    const answer = answerFreeText(text);
    pushBot(answer);
  };

  const lastBot = [...messages].reverse().find((m) => m.role === "bot");
  const showOptions = lastBot?.options && lastBot.id === messages[messages.length - 1].id;

  return (
    <div className="flex h-[600px] flex-col overflow-hidden rounded-3xl border bg-card shadow-card">
      {/* Header */}
      <div className="flex items-center gap-3 bg-gradient-hero px-5 py-4 text-primary-foreground">
        <div className="grid h-11 w-11 place-items-center rounded-full bg-background/20 backdrop-blur">
          <Bot className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold leading-tight">Election Guide Assistant</h3>
          <p className="text-xs opacity-90">Online • Hindi + English</p>
        </div>
        <Sparkles className="h-5 w-5 opacity-80" />
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-chat px-4 py-5">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-end gap-2 animate-fade-up ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {m.role === "bot" && (
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </div>
            )}
            <div
              className={`max-w-[78%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-soft ${
                m.role === "user"
                  ? "rounded-br-sm bg-bubble-user text-bubble-user-foreground"
                  : "rounded-bl-sm bg-bubble-bot text-bubble-bot-foreground"
              }`}
            >
              {m.text}
            </div>
            {m.role === "user" && (
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="flex items-end gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl rounded-bl-sm bg-bubble-bot px-4 py-3 shadow-soft">
              <div className="flex gap-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
              </div>
            </div>
          </div>
        )}

        {showOptions && !typing && (
          <div className="flex flex-wrap gap-2 pl-10 pt-1 animate-bounce-in">
            {lastBot!.options!.map((o) => (
              <Button
                key={o.value}
                size="sm"
                variant="outline"
                className="rounded-full border-primary/30 bg-card hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleOption(o.value, o.label)}
              >
                {o.label}
              </Button>
            ))}
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="flex items-center gap-2 border-t bg-card px-3 py-3">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Apna sawal yahan likho... (e.g. Can I vote without voter ID?)"
          className="rounded-full border-muted bg-muted/40 focus-visible:ring-primary"
        />
        <Button
          type="submit"
          size="icon"
          className="h-10 w-10 shrink-0 rounded-full bg-gradient-hero text-primary-foreground shadow-soft"
          disabled={!input.trim()}
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
};
