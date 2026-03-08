import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { TERMINAL_COMMANDS } from "@/data";

export function Terminal() {
  const [lines, setLines] = useState<
    { type: "input" | "output"; text: string }[]
  >([]);
  const [currentCmd, setCurrentCmd] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Blink cursor
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((prev) => !prev), 530);
    return () => clearInterval(interval);
  }, []);

  // Auto scroll
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const typeOutput = useCallback(async (output: string[], delay: number) => {
    for (const line of output) {
      await new Promise((resolve) => setTimeout(resolve, delay));
      setLines((prev) => [...prev, { type: "output", text: line }]);
    }
  }, []);

  const typeCommand = useCallback(async (command: string) => {
    setIsTyping(true);
    let typed = "";
    for (const char of command) {
      typed += char;
      setUserInput(typed);
      await new Promise((resolve) =>
        setTimeout(resolve, 40 + Math.random() * 30),
      );
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
    setUserInput("");
    setLines((prev) => [...prev, { type: "input", text: `$ ${command}` }]);
    setIsTyping(false);
  }, []);

  const runDemo = useCallback(async () => {
    for (let i = 0; i < TERMINAL_COMMANDS.length; i++) {
      const cmd = TERMINAL_COMMANDS[i];
      await typeCommand(cmd.command);
      await typeOutput(cmd.output, cmd.delay);
      if (i < TERMINAL_COMMANDS.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
    }
    setCurrentCmd(TERMINAL_COMMANDS.length);
  }, [typeCommand, typeOutput]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isTyping) {
      if (currentCmd === 0) {
        runDemo();
      } else if (userInput.trim()) {
        setLines((prev) => [
          ...prev,
          { type: "input", text: `$ ${userInput}` },
          { type: "output", text: `command not found: ${userInput}` },
          { type: "output", text: "Try: ssh jeongwoon@myapplication.dev" },
        ]);
        setUserInput("");
      }
    }
  };

  return (
    <SectionWrapper id="terminal">
      <motion.p
        className="text-sm text-violet-400 font-medium tracking-widest uppercase mb-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Interactive Terminal
      </motion.p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
        <span className="gradient-text">시스템의 근본</span>
      </h2>
      <p className="text-muted-foreground mb-8 max-w-xl">
        보안과 저수준 이해까지 아우르는 기술적 깊이를 보여드립니다.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        {/* Terminal window */}
        <div className="rounded-2xl border border-border/50 overflow-hidden shadow-2xl shadow-violet-500/5">
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-card/80 border-b border-border/50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs text-muted-foreground ml-2 font-mono">
              jeongwoon@portfolio ~ zsh
            </span>
          </div>

          {/* Terminal body */}
          <div
            ref={terminalRef}
            onClick={() => inputRef.current?.focus()}
            className="bg-[#0d1117] p-4 sm:p-6 min-h-[400px] max-h-[500px] overflow-y-auto font-mono text-sm leading-relaxed cursor-text"
          >
            {/* Welcome message */}
            {lines.length === 0 && !isTyping && (
              <div className="text-muted-foreground mb-4">
                <p className="text-green-400 mb-2">
                  Welcome to Jeongwoon's Terminal
                </p>
                <p className="text-muted-foreground/60 text-xs mb-4">
                  Press Enter to start the demo, or type your own commands.
                </p>
              </div>
            )}

            {/* Output lines */}
            {lines.map((line, i) => (
              <div
                key={i}
                className={`${
                  line.type === "input" ? "text-green-400" : "text-gray-300"
                } whitespace-pre-wrap`}
              >
                {line.text}
              </div>
            ))}

            {/* Current input line */}
            <div className="flex items-center text-green-400">
              <span className="mr-2">$</span>
              <span>{userInput}</span>
              <span
                className={`inline-block w-2 h-4 ml-0.5 ${
                  showCursor ? "bg-green-400" : "bg-transparent"
                }`}
              />
              <input
                ref={inputRef}
                value={userInput}
                onChange={(e) => !isTyping && setUserInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="absolute opacity-0 w-0 h-0"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground/50 mt-4">
          클릭하고 Enter를 눌러 데모를 시작하세요
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
