import React, { useRef, useState } from 'react';
import { Column, Row, Container } from './components/Layout';
import { ArrowDown, Info, Layout as LayoutIcon, List } from 'lucide-react';

export default function App() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(false);

  // Function to scroll to the bottom of the list
  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  // Check scroll position to show/hide the button
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const atBottom = scrollHeight - scrollTop - clientHeight < 20;
      setIsAtBottom(atBottom);
    }
  };

  // Simple list of items
  const items = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    text: `List Item Number ${i + 1}`,
    color: i % 2 === 0 ? 'bg-blue-100' : 'bg-green-100',
  }));

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <Column gap={6}>
        {/* Simple Header */}
        <Container color="#3b82f6" padding={4} borderRadius="8px" className="text-white shadow-md">
          <Row justify="between">
            <h1 className="text-xl font-bold">My First Layout App</h1>
            <LayoutIcon size={24} />
          </Row>
        </Container>

        {/* Layout Demonstration Section */}
        <Container color="white" padding={6} borderRadius="8px" className="border border-gray-200 shadow-sm">
          <Column gap={4}>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Info size={20} className="text-blue-500" />
              Layout Basics
            </h2>
            <p className="text-gray-600 text-sm">
              This app uses <b>Row</b>, <b>Column</b>, and <b>Container</b> widgets to structure the page, just like in Flutter!
            </p>
            
            <Row gap={4} className="bg-gray-50 p-4 rounded border border-dashed border-gray-300">
              <Container color="#ef4444" padding={4} borderRadius="4px" className="text-white text-xs font-bold">
                Box 1 (Row)
              </Container>
              <Container color="#10b981" padding={4} borderRadius="4px" className="text-white text-xs font-bold">
                Box 2 (Row)
              </Container>
              <Container color="#f59e0b" padding={4} borderRadius="4px" className="text-white text-xs font-bold">
                Box 3 (Row)
              </Container>
            </Row>
          </Column>
        </Container>

        {/* Scrollable List Section */}
        <Column gap={3}>
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <List size={20} className="text-blue-500" />
            Scrollable List
          </h2>
          
          <div className="relative">
            {/* The Scrollable Area */}
            <div 
              ref={scrollRef}
              onScroll={handleScroll}
              className="h-64 overflow-y-auto border-2 border-gray-200 rounded-lg bg-white p-4 space-y-2"
            >
              {items.map((item) => (
                <div key={item.id} className={`${item.color} p-3 rounded border border-gray-200 text-sm font-medium`}>
                  {item.text}
                </div>
              ))}
              <div className="text-center text-gray-400 text-xs py-4">
                --- End of List ---
              </div>
            </div>

            {/* Scroll to Bottom Button */}
            {!isAtBottom && (
              <button 
                onClick={scrollToBottom}
                className="absolute bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-colors flex items-center gap-2"
              >
                <span className="text-xs font-bold">Go to Bottom</span>
                <ArrowDown size={16} />
              </button>
            )}
          </div>
        </Column>

        {/* Simple Footer */}
        <footer className="text-center py-8 text-gray-400 text-xs border-t border-gray-100">
          <p>Created for learning Flutter-style layouts in React</p>
        </footer>
      </Column>
    </div>
  );
}
