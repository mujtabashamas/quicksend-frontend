import Button from 'components/Button';
import Eye from '../../Icons/Eye';
import Input from 'components/Input';
import React, { useEffect, useState } from 'react';
import Lock from '../../Icons/Lock';
import Dropdown from 'components/Dropdown';
import { toast } from 'react-toastify';
import { updateUserProfile, updateUserPassword } from '../../api/index';
import { useAppSelector, useAppDispatch } from '../../store';

const Den = [
    { id: 0, name: "Day" },
    { id: 1, name: '1' },
    { id: 2, name: '2' },
    { id: 3, name: '3' },
    { id: 4, name: '4' },
    { id: 5, name: '5' },
    { id: 6, name: '6' },
    { id: 6, name: '7' },
    { id: 8, name: '8' },
    { id: 9, name: '9' },
    { id: 10, name: '10' },
    { id: 11, name: '11' },
    { id: 12, name: '12' },
    { id: 13, name: '13' },
    { id: 14, name: '14' },
    { id: 15, name: '15' },
    { id: 16, name: '16' },
    { id: 17, name: '17' },
    { id: 18, name: '18' },
    { id: 19, name: '19' },
    { id: 20, name: '20' },
    { id: 21, name: '21' },
    { id: 22, name: '22' },
    { id: 23, name: '23' },
    { id: 24, name: '24' },
    { id: 25, name: '25' },
    { id: 26, name: '26' },
    { id: 27, name: '27' },
    { id: 28, name: '28' },
    { id: 29, name: '29' },
    { id: 30, name: '30' },
    { id: 31, name: '31' }
]
const Mesiac = [
    { id: 0, name: "Year" },
    { id: 1954, name: "1954" },
    { id: 1955, name: "1955" },
    { id: 1956, name: "1956" },
    { id: 1957, name: "1957" },
    { id: 1958, name: "1958" },
    { id: 1959, name: "1959" },
    { id: 1960, name: "1960" },
    { id: 1961, name: "1961" },
    { id: 1962, name: "1962" },
    { id: 1963, name: "1963" },
    { id: 1964, name: "1964" },
    { id: 1965, name: "1965" },
    { id: 1966, name: "1966" },
    { id: 1967, name: "1967" },
    { id: 1968, name: "1968" },
    { id: 1969, name: "1969" },
    { id: 1970, name: "1970" },
    { id: 1971, name: "1971" },
    { id: 1972, name: "1972" },
    { id: 1973, name: "1973" },
    { id: 1974, name: "1974" },
    { id: 1975, name: "1975" },
    { id: 1976, name: "1976" },
    { id: 1977, name: "1977" },
    { id: 1978, name: "1978" },
    { id: 1979, name: "1979" },
    { id: 1980, name: "1980" },
    { id: 1981, name: "1981" },
    { id: 1982, name: "1982" },
    { id: 1983, name: "1983" },
    { id: 1984, name: "1984" },
    { id: 1985, name: "1985" },
    { id: 1986, name: "1986" },
    { id: 1987, name: "1987" },
    { id: 1988, name: "1988" },
    { id: 1989, name: "1989" },
    { id: 1990, name: "1990" },
    { id: 1991, name: "1991" },
    { id: 1992, name: "1992" },
    { id: 1993, name: "1993" },
    { id: 1994, name: "1994" },
    { id: 1995, name: "1995" },
    { id: 1996, name: "1996" },
    { id: 1997, name: "1997" },
    { id: 1998, name: "1998" },
    { id: 1999, name: "1999" },
    { id: 2000, name: "2000" },
    { id: 2001, name: "2001" },
    { id: 2002, name: "2002" },
    { id: 2003, name: "2003" },
    { id: 2004, name: "2004" },
    { id: 2005, name: "2005" },
    { id: 2006, name: "2006" },
    { id: 2007, name: "2007" },
    { id: 2008, name: "2008" },
    { id: 2009, name: "2009" },
    { id: 2010, name: "2010" },
    { id: 2011, name: "2011" },
    { id: 2012, name: "2012" },
    { id: 2013, name: "2013" },
    { id: 2014, name: "2014" },
    { id: 2015, name: "2015" },
    { id: 2016, name: "2016" },
    { id: 2017, name: "2017" },
    { id: 2018, name: "2018" },
    { id: 2019, name: "2019" },
    { id: 2020, name: "2020" },
    { id: 2021, name: "2021" },
    { id: 2022, name: "2022" },
    { id: 2023, name: "2023" },
    { id: 2024, name: "2024" }
]
const Rok = [
    { id: 0, name: "Month" },
    { id: 1, name: "January" },
    { id: 2, name: "February" },
    { id: 3, name: "March" },
    { id: 4, name: "April" },
    { id: 5, name: "May" },
    { id: 6, name: "June" },
    { id: 7, name: "July" },
    { id: 8, name: "August" },
    { id: 9, name: "September" },
    { id: 10, name: "October" },
    { id: 11, name: "November" },
    { id: 12, name: "December" }
];

function Profile() {
    const userData = useAppSelector((state) => state.userData);

    // State for form inputs
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [gender, setGender] = useState('');
    const [day, setDay] = useState(Den[0]);
    const [month, setMonth] = useState(Rok[0]);
    const [year, setYear] = useState(Mesiac[0]);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);

    useEffect(() => {
        setEmail(userData?.user?.email);
        setFirstName(userData?.user?.firstName);
        setLastName(userData?.user?.lastName);
        setGender(userData?.user?.gender);

        if (userData?.user?.dateOfBirth) {
            const DOB = new Date(userData.user.dateOfBirth);

            const D = Den[DOB.getDate()];
            const M = Rok[DOB.getMonth() + 1];
            const Y = Mesiac.find(item => item.id === DOB.getFullYear());

            setDay(D);
            setMonth(M);
            setYear(Y);
            // console.log(day)
            // console.log(month)
            // console.log(year)
        }

    }, [userData]);

    // Function to handle form submission
    const handleUpdateUserProfile = async (e) => {
        e.preventDefault();

        if (!/\S+@\S+\.\S+/.test(email)) {
            toast.error('Please enter a valid email');
            return;
        }

        var dateOfBirth = null;
        
        if(day.id !== 0 && (month.id === 0 || year.id === 0)) {
            toast.error('Please enter a valid date of birth');
            return;
        }
        if(month.id !== 0 && (day.id === 0 || year.id === 0)) {
            toast.error('Please enter a valid date of birth');
            return;
        }
        if(year.id !== 0 && (month.id === 0 || day.id === 0)) {
            toast.error('Please enter a valid date of birth');
            return;
        }

        if(day.id !== 0 && month.id !== 0 && year.id !== 0) {
            // console.log(year)
            const Y = year.id;
            const M = month.id - 1;
            const D = day.id;
            dateOfBirth = new Date(Y, M, D).toString();
            // console.log(dateOfBirth);
        }

        setLoading(true);
        const res = await updateUserProfile({ email, firstName, lastName, gender, dateOfBirth });
        if (res) {
            setLoading(false);
        }
        setLoading(false);
    };

    const handleUpdateUserPassword = async (e) => {
        e.preventDefault();

        if (oldPassword === '') {
            toast.error('Old Password cannot be empty.');
            return;
        }

        if (newPassword === '') {
            toast.error('New Password cannot be empty.');
            return;
        }

        if (newPassword.length < 6) {
            toast.error('Password must be at least 6 characters long.');
            return;
        }

        if (confirmNewPassword === '') {
            toast.error('Confirm password cannot be empty.');
            return;
        }

        if (confirmNewPassword.length < 6) {
            toast.error('Confirm password must be at least 6 characters long.');
            return;
        }

        if (newPassword !== confirmNewPassword) {
            toast.error('Confirm Password do not match.');
            return;
        }

        setPasswordLoading(true);
        const res = await updateUserPassword({ oldPassword, newPassword, confirmNewPassword });
        if (res) {
            setPasswordLoading(false);
        }
        setPasswordLoading(false);
    }

    return (
        <div className='text-gray-400 max-w-[690px] w-full mx-auto pt-4 md:pt-[76px] '>
            <div className='max-w-[690px] w-full'>
                <h2 className='text-[32px] md:text-4xl font-medium mb-6 hidden md:block'>Môj profil</h2>
                <div className='grid md:grid-cols-2 md:gap-8'>
                    <div className='mb-5'>
                        <h1 className='text-lg font-medium mb-5'>Kontaktné údaje</h1>
                        <Input placeholder='Meno' value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                        <Input placeholder='Priezvisko' value={lastName} onChange={(e) => setLastName(e.target.value)} />
                        <Input placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />

                        <Input placeholder='Telefón' value={phone} onChange={(e) => setPhone(e.target.value)} />

                 
                        <div className="flex gap-6 mt-1 mb-5 justify-between items-center">
                            <input type="radio" id="radio1" name="radiogroup" value="man" checked={gender === "man"} onChange={(e) => setGender(e.target.value)} />
                            <label className="text-base font-normal" for="radio1">muž</label>

                            <input type="radio" id="radio2" name="radiogroup" value="woman" checked={gender === "woman"} onChange={(e) => setGender(e.target.value)} />
                            <label className="text-base font-normal" for="radio2">žena</label>

                            <input type="radio" id="radio3" name="radiogroup" value="other" checked={gender === "other"} onChange={(e) => setGender(e.target.value)} />
                            <label className="text-base font-normal" for="radio3">neuvádzať</label>
                        </div>
                        <div className='flex items-center gap-4 mb-4'>
                            <Dropdown className='!w-[100px]' array={Den} active={true} getValue={day} setValue={setDay} />
                            <Dropdown className='!w-[100px]' array={Mesiac} active={true} getValue={year} setValue={setYear} />
                            <Dropdown className='!w-[100px]' array={Rok} active={true} getValue={month} setValue={setMonth} />
                        </div>
                        <Button color='gradient' type='button' className='w-full  !border-none' onClick={handleUpdateUserProfile} >
                            <span className='flex flex-row justify-center gap-2'>
                                {loading && (
                                    <svg
                                        width='20'
                                        height='20'
                                        fill='currentColor'
                                        className='animate-spin'
                                        viewBox='0 0 1792 1792'
                                        xmlns='http://www.w3.org/2000/svg'
                                    >
                                        <path d='M526 1394q0 53-37.5 90.5t-90.5 37.5q-52 0-90-38t-38-90q0-53 37.5-90.5t90.5-37.5 90.5 37.5 37.5 90.5zm498 206q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-704-704q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm1202 498q0 52-38 90t-90 38q-53 0-90.5-37.5t-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-964-996q0 66-47 113t-113 47-113-47-47-113 47-113 113-47 113 47 47 113zm1170 498q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-640-704q0 80-56 136t-136 56-136-56-56-136 56-136 136-56 136 56 56 136zm530 206q0 93-66 158.5t-158 65.5q-93 0-158.5-65.5t-65.5-158.5q0-92 65.5-158t158.5-66q92 0 158 66t66 158z'></path>
                                    </svg>
                                )}
                                Uložiť
                            </span>
                        </Button>

                    </div>

                    <div className='md:border-none border border-gray-200 border-x-0 border-b-0 pt-5 md:pt-0'>
                        <h1 className='text-lg font-medium mb-5'>Zmena hesla</h1>
                        <div className='relative'>

                            <Input
                                placeholder='Staré heslo'
                                type='password' value={oldPassword} onChange={(e) => setOldPassword(e.target.value)}
                            />
                            <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                        </div>
                        <div className='relative'>

                            <Input
                                placeholder='Nové heslo'
                                type='password' value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                            />
                            <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                        </div>
                        <div className='relative'>

                            <Input
                                placeholder='Zopakujte nové heslo'
                                type='password' value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)}
                            />
                            <Eye className='absolute inset-y-0 right-0 top-4 cursor-pointer mr-2' />
                        </div>
                        <Button type='button' color='gradient' className='w-full  !border-none mb-5' onClick={handleUpdateUserPassword} >
                            <span className='flex flex-row justify-center gap-2'>
                                {passwordLoading && (
                                    <svg
                                        width='20'
                                        height='20'
                                        fill='currentColor'
                                        className='animate-spin'
                                        viewBox='0 0 1792 1792'
                                        xmlns='http://www.w3.org/2000/svg'
                                    >
                                        <path d='M526 1394q0 53-37.5 90.5t-90.5 37.5q-52 0-90-38t-38-90q0-53 37.5-90.5t90.5-37.5 90.5 37.5 37.5 90.5zm498 206q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-704-704q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm1202 498q0 52-38 90t-90 38q-53 0-90.5-37.5t-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-964-996q0 66-47 113t-113 47-113-47-47-113 47-113 113-47 113 47 47 113zm1170 498q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-640-704q0 80-56 136t-136 56-136-56-56-136 56-136 136-56 136 56 56 136zm530 206q0 93-66 158.5t-158 65.5q-93 0-158.5-65.5t-65.5-158.5q0-92 65.5-158t158.5-66q92 0 158 66t66 158z'></path>
                                    </svg>
                                )}
                                Uložit heslo
                            </span>
                        </Button>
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