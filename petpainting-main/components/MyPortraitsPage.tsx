import React from 'react';
import { useQuery } from "convex/react";
import { useConvexAuth } from "convex/react";
import { api } from "../convex/_generated/api";

interface MyPortraitsPageProps {
  onNavigate: (path: string) => void;
}

export const MyPortraitsPage: React.FC<MyPortraitsPageProps> = ({ onNavigate }) => {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const generations = useQuery(api.userFunctions.myGenerations);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-pulse text-gray-400 font-medium">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-2xl mx-auto px-6 py-20 text-center space-y-6">
          <div className="w-16 h-16 mx-auto bg-lavender-400/20 rounded-full flex items-center justify-center">
            <span className="text-3xl">🎨</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-black tracking-tight">My Portraits</h1>
          <p className="text-gray-500 font-medium text-lg">Sign in to view your portrait history.</p>
          <button
            onClick={() => onNavigate('/auth')}
            className="inline-flex items-center gap-2 px-8 py-3 bg-lavender-400 text-white font-bold rounded-2xl hover:bg-lavender-500 transition-colors"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl md:text-5xl font-display font-black text-black tracking-tight">My Portraits</h1>
            <p className="text-gray-500 font-medium mt-2">Your recent portrait generations</p>
          </div>
          <button
            onClick={() => onNavigate('/')}
            className="px-6 py-2.5 bg-lavender-400 text-white font-bold rounded-2xl hover:bg-lavender-500 transition-colors text-sm"
          >
            + New Portrait
          </button>
        </div>

        {generations === undefined ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square bg-cream-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : generations.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <div className="w-20 h-20 mx-auto bg-cream-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">🖼️</span>
            </div>
            <h2 className="text-xl font-display font-bold text-black">No portraits yet</h2>
            <p className="text-gray-400 font-medium max-w-sm mx-auto">
              Upload a photo of your pet to create your first custom watercolor portrait.
            </p>
            <button
              onClick={() => onNavigate('/')}
              className="mt-4 inline-flex items-center gap-2 px-8 py-3 bg-lavender-400 text-white font-bold rounded-2xl hover:bg-lavender-500 transition-colors"
            >
              Create My First Portrait
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {generations.map((gen) => (
              <div
                key={gen._id}
                className="group relative bg-cream-50 rounded-2xl overflow-hidden border border-cream-200 hover:border-lavender-400/50 transition-all hover:shadow-lg"
              >
                {gen.imageBase64 ? (
                  <img
                    src={gen.imageBase64.startsWith('data:') ? gen.imageBase64 : `data:image/png;base64,${gen.imageBase64}`}
                    alt={`${gen.petName} - ${gen.style}`}
                    className="w-full aspect-square object-cover"
                  />
                ) : (
                  <div className="w-full aspect-square bg-cream-100 flex items-center justify-center">
                    <span className="text-4xl opacity-30">🎨</span>
                  </div>
                )}
                <div className="p-3">
                  <p className="font-bold text-black text-sm truncate">{gen.petName}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-400 capitalize">{gen.style.replace(/_/g, ' ')}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      gen.status === 'complete'
                        ? 'text-green-600 bg-green-100'
                        : gen.status === 'failed'
                          ? 'text-red-600 bg-red-100'
                          : 'text-yellow-600 bg-yellow-100'
                    }`}>
                      {gen.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-300 mt-1">
                    {new Date(gen.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
