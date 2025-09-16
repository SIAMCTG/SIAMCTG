import React, { useState } from "react";
import { MessageCircle, Phone, X, Mail } from "lucide-react";
import { Button } from "./ui/button";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    {
      icon: Phone,
      label: "Phone",
      value: "+8801842255811",
      href: "tel:+8801842255811",
      color: "bg-green-500"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "WhatsApp",
      href: "https://web.whatsapp.com/send?phone=8801842255811",
      color: "bg-green-600"
    },
    {
      icon: MessageCircle,
      label: "Messenger",
      value: "Facebook Messenger",
      href: "https://m.me/linkintechseo",
      color: "bg-blue-500"
    },
    {
      icon: Mail,
      label: "Email",
      value: "linkintechseo@gmail.com",
      href: "mailto:linkintechseo@gmail.com",
      color: "bg-red-500"
    }
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen && (
        <div className="mb-4 bg-white rounded-lg shadow-lg p-4 w-64 border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Contact us</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            {contactOptions.map((option, index) => {
              const IconComponent = option.icon;
              return (
                <a
                  key={index}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className={`${option.color} p-2 rounded-full`}>
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{option.label}</p>
                    <p className="text-xs text-gray-600">{option.value}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-red-500 hover:bg-red-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </Button>
    </div>
  );
};

export default ChatWidget;