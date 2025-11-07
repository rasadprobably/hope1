import React from 'react';

const LightbulbIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a7.5 7.5 0 0 1-7.5 0c-1.42 0-2.798-.38-4.04-1.034a7.5 7.5 0 1 1 15.58 0c-1.242.654-2.62 1.034-4.04 1.034Z" />
    </svg>
);

const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
    </svg>
);

const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
    </svg>
);


interface HomePageProps {
    onNewChat: () => void;
    onStartChatWithPrompt: (prompt: string) => void;
}

const suggestions = [
    {
        icon: LightbulbIcon,
        title: "Brainstorm Ideas",
        prompt: "Help me brainstorm business ideas for a subscription box service.",
    },
    {
        icon: ClipboardIcon,
        title: "Draft a Plan",
        prompt: "Create a simple one-page business plan for a local coffee shop.",
    },
    {
        icon: ChartBarIcon,
        title: "Marketing Strategy",
        prompt: "What are 5 low-cost marketing strategies for a new e-commerce store?",
    },
];

const HomePage: React.FC<HomePageProps> = ({ onNewChat, onStartChatWithPrompt }) => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-4 sm:p-8 bg-neutral-950 h-full">
            <div className="max-w-3xl w-full">
                <h1 className="text-4xl sm:text-5xl font-bold text-neutral-100">Welcome to Hope</h1>
                <p className="text-neutral-400 mt-4 text-lg">Your AI partner for building your dream business. Let's turn your ideas into reality.</p>
                <button
                    onClick={onNewChat}
                    className="mt-8 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg"
                >
                    Start a New Chat
                </button>

                <div className="mt-12 pt-8 border-t border-neutral-800">
                    <h2 className="text-xl font-semibold text-neutral-300">Or get started with a suggestion:</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                        {suggestions.map((suggestion, index) => (
                            <button
                                key={index}
                                onClick={() => onStartChatWithPrompt(suggestion.prompt)}
                                className="p-4 bg-neutral-900 rounded-lg text-left hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <suggestion.icon className="w-8 h-8 text-blue-400 mb-2" />
                                <h3 className="font-semibold text-neutral-200">{suggestion.title}</h3>
                                <p className="text-sm text-neutral-400 mt-1">{suggestion.prompt}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;