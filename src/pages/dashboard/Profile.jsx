import Button from 'components/Button'
import Eye from '../../Icons/Eye'
import Input from 'components/Input'
import React from 'react'
import Lock from '../../Icons/Lock'
import Dropdown from 'components/Dropdown'
const Den = [
    { id: 1, name: '1 ' },
    { id: 2, name: '2 ' },
    { id: 3, name: '3 ' },
    { id: 4, name: '4 ' },
    { id: 5, name: '5 ' },
    { id: 6, name: '6 ' },
    { id: 6, name: '7 ' },

]
const Mesiac = [
    {
        "name": "2024",
        "id": 2024
    },
    {
        "name": "2023",
        "id": 2023
    },
    {
        "name": "2022",
        "id": 2022
    },
    {
        "name": "2021",
        "id": 2021
    },
    {
        "name": "2020",
        "id": 2020
    },
    {
        "name": "2019",
        "id": 2019
    },
    {
        "name": "2018",
        "id": 2018
    },
    {
        "name": "2017",
        "id": 2017
    },
    {
        "name": "2016",
        "id": 2016
    },
    {
        "name": "2015",
        "id": 2015
    },
    {
        "name": "2014",
        "id": 2014
    },
    {
        "name": "2013",
        "id": 2013
    },
    {
        "name": "2012",
        "id": 2012
    },
    {
        "name": "2011",
        "id": 2011
    },
    {
        "name": "2010",
        "id": 2010
    },
    {
        "name": "2009",
        "id": 2009
    },
    {
        "name": "2008",
        "id": 2008
    },
    {
        "name": "2007",
        "id": 2007
    },
    {
        "name": "2006",
        "id": 2006
    },
    {
        "name": "2005",
        "id": 2005
    },
    {
        "name": "2004",
        "id": 2004
    },
    {
        "name": "2003",
        "id": 2003
    },
    {
        "name": "2002",
        "id": 2002
    },
    {
        "name": "2001",
        "id": 2001
    },
    {
        "name": "2000",
        "id": 2000
    },
    {
        "name": "1999",
        "id": 1999
    },
    {
        "name": "1998",
        "id": 1998
    },
    {
        "name": "1997",
        "id": 1997
    },
    {
        "name": "1996",
        "id": 1996
    },
    {
        "name": "1995",
        "id": 1995
    },
    {
        "name": "1994",
        "id": 1994
    },
    {
        "name": "1993",
        "id": 1993
    },
    {
        "name": "1992",
        "id": 1992
    },
    {
        "name": "1991",
        "id": 1991
    },
    {
        "name": "1990",
        "id": 1990
    },
    {
        "name": "1989",
        "id": 1989
    },
    {
        "name": "1988",
        "id": 1988
    },
    {
        "name": "1987",
        "id": 1987
    },
    {
        "name": "1986",
        "id": 1986
    },
    {
        "name": "1985",
        "id": 1985
    },
    {
        "name": "1984",
        "id": 1984
    },
    {
        "name": "1983",
        "id": 1983
    },
    {
        "name": "1982",
        "id": 1982
    },
    {
        "name": "1981",
        "id": 1981
    },
    {
        "name": "1980",
        "id": 1980
    },
    {
        "name": "1979",
        "id": 1979
    },
    {
        "name": "1978",
        "id": 1978
    },
    {
        "name": "1977",
        "id": 1977
    },
    {
        "name": "1976",
        "id": 1976
    },
    {
        "name": "1975",
        "id": 1975
    },
    {
        "name": "1974",
        "id": 1974
    },
    {
        "name": "1973",
        "id": 1973
    },
    {
        "name": "1972",
        "id": 1972
    },
    {
        "name": "1971",
        "id": 1971
    },
    {
        "name": "1970",
        "id": 1970
    },
    {
        "name": "1969",
        "id": 1969
    },
    {
        "name": "1968",
        "id": 1968
    },
    {
        "name": "1967",
        "id": 1967
    },
    {
        "name": "1966",
        "id": 1966
    },
    {
        "name": "1965",
        "id": 1965
    },
    {
        "name": "1964",
        "id": 1964
    },
    {
        "name": "1963",
        "id": 1963
    },
    {
        "name": "1962",
        "id": 1962
    },
    {
        "name": "1961",
        "id": 1961
    },
    {
        "name": "1960",
        "id": 1960
    },
    {
        "name": "1959",
        "id": 1959
    },
    {
        "name": "1958",
        "id": 1958
    },
    {
        "name": "1957",
        "id": 1957
    },
    {
        "name": "1956",
        "id": 1956
    },
    {
        "name": "1955",
        "id": 1955
    },
    {
        "name": "1954",
        "id": 1954
    }
]


const Rok = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function Profile() {

    const [selectedOption, setSelectedOption] = React.useState('muž');
    const handleOptionChange = (event) => {
        setSelectedOption(event.target.value);
    };

    return (
        <div className='text-gray-400 max-w-[690px] w-full mx-auto pt-4 md:pt-[76px] '>
            <div className='max-w-[690px] w-full'>
                <h2 className='text-[32px] md:text-4xl font-medium mb-6 hidden md:block'>Môj profil</h2>
                <div className='grid md:grid-cols-2 md:gap-8'>
                    <div className='mb-5'>
                        <h1 className='text-lg font-medium mb-5'>Osobné údaje</h1>
                        <Input placeholder='E-mail' />
                        <Input placeholder='Meno' />
                        <Input placeholder='Priezvisko' />
                        <div className="flex gap-6 mt-1 mb-5 justify-between items-center">


                            <input type="radio" id="radio1" name="radiogroup" />
                            <label className="text-base font-normal" for="radio1">muž</label>

                            <input type="radio" id="radio2" name="radiogroup" />
                            <label className="text-base font-normal" for="radio2">žena</label>

                            <input type="radio" id="radio3" name="radiogroup" />
                            <label className="text-base font-normal" for="radio3">neuvádzať</label>

                        </div>
                        <div className='flex items-center gap-4 mb-4'>
                            <Dropdown className='!w-[100px]' array={Den} active={true} />

                            <Dropdown className='!w-[100px]' array={Mesiac.reverse()} active={true} />
                            <Dropdown className='!w-[100px]' array={Rok.map(name => {
                                return { id: name, name: name };
                            })} active={true} />
                        </div>
                        <Button color='gradient' type='submit' className='w-full  !border-none'>Uložiť</Button>

                    </div>

                    <div className='md:border-none border border-gray-200 border-x-0 border-b-0 pt-5 md:pt-0'>
                        <h1 className='text-lg font-medium mb-5'>Zmena hesla</h1>
                        <div className='relative'>

                            <Input
                                placeholder='Staré heslo'
                                type='password'
                            />
                            <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                        </div>
                        <div className='relative'>

                            <Input
                                placeholder='Nové heslo'
                                type='password'
                            />
                            <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                        </div>
                        <div className='relative'>

                            <Input
                                placeholder='Zopakujte nové heslo'
                                type='password'
                            />
                            <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                        </div>
                        <Button type='submit' color='gradient' className='w-full  !border-none mb-5'>Uložit heslo</Button>
                        {/* <div className='flex justify-center items-center text-sm font-normal gap-2'>
                            <Lock />
                            Zabudnuté heslo?
                        </div> */}
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Profile