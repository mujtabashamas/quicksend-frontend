import { Fragment, useEffect, useState } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import ArrowDown from '../Icons/ArrowDown';

export default function Dropdown({ array, className, active, dark, strategy, drawer, setValue, getValue}) {
  const [selected, setSelected] = useState(array[0]);
  const [query, setQuery] = useState('');
  const handleChange = (value) => {
    setSelected(value);
    if (setValue) {
      setValue(value);
    }
  };

  useEffect(() => {
    if (getValue) {
      setSelected(getValue);
    }
  }, [getValue]);

  return (
    <div className="">
      <Listbox value={selected} onChange={handleChange}>
        <div className="relative ">
          <Listbox.Button className={`relative min-w-full cursor-pointer text-left text-gray-15 border 
          border-gray-200 rounded-md focus-visible:ring-[#b3b5be] focus:border-[#b3b5be] 
          sm:text-sm ${className}`}>
            <div className='flex flex-row items-center relative rounded-md'>
              <span className={`w-full border-none p-[0.8rem] font-normal rounded-md text-base text-gray-15 ${dark ? 'bg-black text-white rounded-md' : drawer ? 'bg-transparent text-white' : 'bg-white'} ${strategy && '!text-xs'}`}>
                {selected.name}
              </span>
              {active && <div className='absolute bottom-2 left-3 border border-t-0 border-gray-400 w-8'></div>}
              <ArrowDown className={`absolute w-6 h-6 right-0 flex items-center pr-2 ${dark || drawer ? 'fill-white' : 'fill-current'}`} />
            </div>
          </Listbox.Button>

          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            afterLeave={() => setQuery('')}
          >
            <Listbox.Options className={`absolute mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white border border-gray-200 p-1 text-base outline-none sm:text-sm z-[999999]`}>
              {array.map((item) => (
                <Listbox.Option
                  key={item.id}
                  className={({ active }) =>
                    `relative cursor-pointer z-20 select-none rounded-lg p-2 ${active ? 'hover:bg-[#EEE] text-gray-80' : 'text-gray-900'}`
                  }
                  value={item}
                >
                  {({ selected, active }) => (
                    <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                      {item.name}
                    </span>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
}
