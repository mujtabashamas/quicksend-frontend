import Button from 'components/Button'
import Input from 'components/Input'
import React from 'react'

function Forget() {
  return (
    <div className='max-w-[1440px] w-full mx-auto px-4 py-[4ppx] md:py-[77px] text-center'>
      <div className='max-w-[613px] mx-auto py-[50px] bg-gray-50 rounded-lg px-5 md:px-12'>
        <h1 className='mb-6 text-[32px] md:text-4xl font-medium'>Zmena hesla</h1>
        <form>
        <Input
          placeholder='Nové heslo'
          className='mb-4' />

        <Input
          placeholder='Zopakujte nové heslo'
          className='mb-4' />

        <div className='flex items-center justify-start'>
          <Button to='/login' type='submit' className=' w-full md:w-[200px] bg-gradient-to-r  from-indigo to-cyan text-white '>Uložiť</Button>
        </div>

        </form>
      </div>
    </div>)
}

export default Forget