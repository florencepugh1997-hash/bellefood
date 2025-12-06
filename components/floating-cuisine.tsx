"use client"

// Floating cuisine-themed decorations that appear across the site
export function FloatingCuisine({ variant = "default" }: { variant?: "default" | "light" | "dark" }) {
    const opacity = variant === "light" ? "opacity-20" : variant === "dark" ? "opacity-40" : "opacity-30"

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Pot */}
            <div
                className={`absolute top-[15%] left-[5%] text-3xl md:text-4xl animate-float ${opacity}`}
                style={{ animationDelay: "0s" }}
            >
                🍲
            </div>

            {/* Chef Cap */}
            <div
                className={`absolute top-[10%] right-[8%] text-2xl md:text-3xl animate-float-delay ${opacity}`}
                style={{ animationDelay: "1s" }}
            >
                👨‍🍳
            </div>

            {/* Pepper */}
            <div
                className={`absolute top-[40%] left-[3%] text-2xl md:text-3xl animate-float ${opacity}`}
                style={{ animationDelay: "2s" }}
            >
                🌶️
            </div>

            {/* Spoon */}
            <div
                className={`absolute bottom-[30%] right-[5%] text-2xl md:text-3xl animate-float-delay ${opacity}`}
                style={{ animationDelay: "0.5s" }}
            >
                🥄
            </div>

            {/* Fork & Knife */}
            <div
                className={`absolute top-[60%] right-[10%] text-xl md:text-2xl animate-float ${opacity}`}
                style={{ animationDelay: "3s" }}
            >
                🍴
            </div>

            {/* Bowl */}
            <div
                className={`absolute bottom-[20%] left-[8%] text-2xl md:text-3xl animate-float-delay ${opacity}`}
                style={{ animationDelay: "1.5s" }}
            >
                🥣
            </div>

            {/* Fire/Flame */}
            <div
                className={`absolute top-[25%] right-[15%] text-xl md:text-2xl animate-float ${opacity}`}
                style={{ animationDelay: "4s" }}
            >
                🔥
            </div>

            {/* Tomato */}
            <div
                className={`absolute bottom-[40%] left-[12%] text-xl md:text-2xl animate-float-delay ${opacity}`}
                style={{ animationDelay: "2.5s" }}
            >
                🍅
            </div>

            {/* Onion */}
            <div
                className={`absolute top-[70%] left-[6%] text-lg md:text-xl animate-float ${opacity}`}
                style={{ animationDelay: "3.5s" }}
            >
                🧅
            </div>

            {/* Garlic */}
            <div
                className={`absolute bottom-[15%] right-[12%] text-lg md:text-xl animate-float-delay ${opacity}`}
                style={{ animationDelay: "4.5s" }}
            >
                🧄
            </div>
        </div>
    )
}

// Smaller version for sections that need subtle decorations
export function FloatingCuisineSmall() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[10%] right-[5%] text-xl animate-float opacity-20" style={{ animationDelay: "0s" }}>🌶️</div>
            <div className="absolute bottom-[15%] left-[5%] text-xl animate-float-delay opacity-15" style={{ animationDelay: "1s" }}>🍲</div>
            <div className="absolute top-[50%] left-[3%] text-lg animate-float opacity-15" style={{ animationDelay: "2s" }}>🥄</div>
            <div className="absolute bottom-[30%] right-[8%] text-lg animate-float-delay opacity-20" style={{ animationDelay: "1.5s" }}>🔥</div>
        </div>
    )
}
