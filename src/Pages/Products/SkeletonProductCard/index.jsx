import React from 'react';

export default function SkeletonProductCard() {
  return (
     <div className="bg-white rounded-2xl border border-third overflow-hidden animate-pulse">
      <div className="h-44 bg-third/50 mx-4 mt-4 rounded-xl mb-3" />
      <div className="p-3 flex flex-col gap-2">
        <div className="h-4 bg-third rounded-lg w-full" />
        <div className="h-4 bg-third rounded-lg w-3/4" />
        <div className="flex justify-between mt-1">
          <div className="h-3 bg-third rounded-lg w-1/3" />
          <div className="h-3 bg-third rounded-lg w-1/4" />
        </div>
        <div className="h-3 bg-third rounded-lg w-1/4" />
        <div className="flex gap-2 mt-2">
          <div className="h-5 bg-third rounded-lg w-2/5" />
          <div className="h-5 bg-third rounded-lg w-1/4" />
        </div>
        <div className="h-9 bg-third rounded-xl mt-2" />
      </div>
    </div>
  );
}
