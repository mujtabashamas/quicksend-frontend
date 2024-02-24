import HorizontalDotsIcon from 'Icons/HorizontalIcon';
import Search from 'Icons/Search';
import AnalyzePopOver from 'components/AnalyzePopOver';
import SimpleBarChart from 'components/BarChart';
import Dropdown from 'components/Dropdown';
import Input from 'components/Input';
import React, { useEffect, useState } from 'react';
import AddNewClient from 'components/Modals/AddNewClient'
import LeftArrow from 'Icons/LeftArrow';
import RightArrow from 'Icons/RightArrow';

import { toast } from 'react-toastify';
import {
  getEmailStrategyAnalytics,
  getCategories,
  getEmailStrategies,
  getEmailStrategyClients,
  deactivateTasks
} from '../../api/index';
import Loader from 'components/Loader';
import * as XLSX from 'xlsx';
import { useParams, useSearchParams, useLocation } from 'react-router-dom';

// const Fillter1 = [
//   { id: 1, name: 'Vyberte kategóriu ' },
//   { id: 2, name: 'Arlene ' },
//   { id: 3, name: 'Devon ' },
//   { id: 4, name: 'Tom ' },
//   { id: 5, name: 'Tanya ' },
//   { id: 6, name: 'Hellen ' },
// ]
// const Fillter2 = [
//   { id: 1, name: 'Vyberte startégiu' },
//   { id: 2, name: 'Arlene ' },
//   { id: 3, name: 'Devon ' },
//   { id: 4, name: 'Tom ' },
//   { id: 5, name: 'Tanya ' },
//   { id: 6, name: 'Hellen ' },
// ]
const Analyze = () => {
  // Sample data
  // const data = [
  //   { id: 1, email: 'info@example.com', name: 'Jane Example', ip: "24.12.2023", active: 'Aktívne' },
  //   { id: 2, email: 'info@example.com', name: 'Jane Example', ip: "24.12.2023", active: 'Neaktívne' },
  //   { id: 3, email: 'info@example.com', name: 'Jane Example', ip: "25.12.2023", active: 'Aktívne' },
  //   { id: 4, email: 'info@example.com', name: 'Jane Example', ip: "25.12.2023", active: 'Aktívne' },
  //   { id: 5, email: 'info@example.com', name: 'Jane Example', ip: "26.12.2023", active: 'Aktívne' },
  //   { id: 6, email: 'info@example.com', name: 'Jane Example', ip: "26.12.2023", active: 'Aktívne' },
  //   { id: 7, email: 'info@example.com', name: 'Jane Example', ip: "27.12.2023", active: 'Neaktívne' },
  //   { id: 8, email: 'info@example.com', name: 'Jane Example', ip: "27.12.2023", active: 'Aktívne' },
  //   { id: 2322, email: 'info@example.com', name: 'Jane Example', ip: "24.12.2023", active: 'Neaktívne' },
  //   { id: 323, email: 'info@example.com', name: 'Jane Example', ip: "25.12.2023", active: 'Aktívne' },
  //   { id: 44, email: 'info@example.com', name: 'Jane Example', ip: "25.12.2023", active: 'Aktívne' },
  //   { id: 243, email: 'info@example.com', name: 'Jane Example', ip: "24.12.2023", active: 'Neaktívne' },
  //   { id: 34, email: 'info@example.com', name: 'Jane Example', ip: "25.12.2023", active: 'Aktívne' },

  // ];


  const data2 = [
    { id: 1, title: 'Meno a priezvisko', title2: 'ExampleCo', des: 'info@example.com', desc: 'Nerozhodnutí klienti' },
    { id: 2, title: 'Meno a priezvisko', title2: 'ExampleCo', des: 'info@example.com', desc: 'Nerozhodnutí klienti' },
    { id: 3, title: 'Meno a priezvisko', title2: 'ExampleCo', des: 'info@example.com', desc: 'Nerozhodnutí klienti' },
    { id: 4, title: 'Meno a priezvisko', title2: 'ExampleCo', des: 'info@example.com', desc: 'Nerozhodnutí klienti' },
    { id: 5, title: 'Meno a priezvisko', title2: 'ExampleCo', des: 'info@example.com', desc: 'Nerozhodnutí klienti' },

  ]

  const [isOpenClient, setIsOpenClient] = React.useState(false)

  function closeModalClient() {
    setIsOpenClient(false)
  }

  function openModalClient() {
    setIsOpenClient(true)
  }
  const location = useLocation();

  const [limit, setLimit] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTasks, setTotalTasks] = useState(0);
  const [searchClient, setSearchClient] = useState('');
  const [tasks, setTasks] = useState([]);
  const [graphData, setGraphData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [categories, setCategories] = React.useState([]);
  const [categoriesDropdown, setCategoriesDropdown] = React.useState([{ id: 0, name: 'Vyberte kategóriu' }]);
  const [category, setCategory] = React.useState(categoriesDropdown[0]);

  const [strategies, setStrategies] = React.useState([]);
  const [strategiesDropdown, setStrategiesDropdown] = React.useState([{ id: 0, name: 'Vyberte stratégiu' }]);
  const [strategy, setStrategy] = React.useState(strategiesDropdown[0]);

  const [clientLimit, setClientLimit] = useState(10);
  const [clientCurrentPage, setClientCurrentPage] = useState(1);
  const [clientTotalPages, setClientTotalPages] = useState(1);
  const [clientCount, setClientCount] = useState(0);

  const [allClients, setAllClients] = React.useState([]);

  useEffect(() => {
    console.log('Set Strategy')
    if (strategiesDropdown.length > 1) {
      if (location.state) {
        console.log(location.state._id)
        setStrategy({ id: location.state._id, name: location.state.name });
        location.state = null;
      }
    }
  }, [strategiesDropdown])

  useEffect(() => {
    const fetchData = async () => {

      // Fetch categories
      const categories = await getCategories();

      if (categories) {
        setCategories(categories);
        const updatedCategoriesDropdown = [
          { id: 0, name: 'Vyberte kategóriu' },
          ...categories.map(res => ({ id: res._id, name: res.name })) // Response array
        ];
        setCategoriesDropdown(updatedCategoriesDropdown);
      }

      // Fetch strategies
      const strategies = await getEmailStrategies();

      if (strategies) {
        setStrategies(strategies);
        const updatedStrategiesDropdown = [
          { id: 0, name: 'Vyberte stratégiu' },
          ...strategies.map(res => ({ id: res._id, name: res.name })) // Response array
        ];
        setStrategiesDropdown(updatedStrategiesDropdown);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getEmailStrategyClients({
        page: clientCurrentPage,
        limit: clientLimit,
      });

      if (response) {
        setAllClients(response.clients);
        setClientCurrentPage(response.page);
        setClientTotalPages(response.pages);
        setClientCount(response.count);
        setClientLimit(response.limit);
      }
    }

    fetchData();
  }, [clientLimit, clientCurrentPage]);

  useEffect(() => {
    const fetchData = async () => {
      if (location.state) return;
      const response = await getEmailStrategyAnalytics({
        limit: limit,
        page: currentPage,
        category: category.id == 0 ? '' : category.name,
        strategy: strategy.id == 0 ? '' : strategy.name,
        client: searchClient,
      });

      if (response) {
        console.log(response);
        setTasks(response.tasks);
        setTotalTasks(response.count);
        setTotalPages(response.pages);
        setCurrentPage(response.page);
        setLimit(response.limit);
        setGraphData(response.graph);
        setLoading(false);
      }
    }

    fetchData();
  }, [limit, currentPage, category, strategy, searchClient]);

  const [selectedRows, setSelectedRows] = useState([]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(tasks.map(row => row._id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleRowSelect = (id, isChecked) => {
    if (isChecked) {
      setSelectedRows(prevSelected => [...prevSelected, id]);
    } else {
      setSelectedRows(prevSelected => prevSelected.filter(rowId => rowId !== id));
    }
  };

  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < tasks.length;
  const isAllSelected = selectedRows.length === tasks.length;

  const handleTaskPageChange = (e, type) => {
    if (limit === 0) return;
    if (type === 'prev') {
      if (currentPage === 1) return;
      setCurrentPage(prevPage => prevPage - 1);
    } else {
      if (currentPage === totalPages) return;
      setCurrentPage(prevPage => prevPage + 1);
    }
  }

  const handleClientPageChange = (e, type) => {
    if (clientLimit === 0) return;
    if (type === 'prev') {
      if (clientCurrentPage === 1) return;
      setClientCurrentPage(prevPage => prevPage - 1);
    } else {
      if (clientCurrentPage === clientTotalPages) return;
      setClientCurrentPage(prevPage => prevPage + 1);
    }
  }

  const handleDeactivate = async (e) => {
    e.preventDefault()
    if (selectedRows.length === 0) {
      toast.error('You have not selected any tasks to deactivate')
      return
    }
    await deactivateTasks(selectedRows);
  }

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(allClients.map(({ clientName, customerEmail }) => ({ clientName, customerEmail })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Clients');
    XLSX.writeFile(workbook, 'clients.xlsx');
  };

  return (
    <div className='w-full mx-auto  pb-10 mb-6'>
      {(loading) && (
        <div>loading...</div>
      )}
      <div className='flex flex-col md:flex-row md:items-center gap-3 md:gap-8 mb-5'>
        <h1 className='font-semibold text-start text-base md:text-2xl '>Filter</h1>
        <Dropdown className=' !w-[235px]' array={categoriesDropdown} setValue={setCategory} getValue={category} dark={true} />
        <Dropdown className=' !w-[235px]' array={strategiesDropdown} setValue={setStrategy} getValue={strategy} dark={true} />
      </div>
      <div className='flex flex-col md:flex-row gap-5'>

        <div className='md:w-[60%] p-6 px-2 bg-gray-40  rounded-[20px]'>
          <div className=" overflow-y-auto h-[605px]">
            <div className="mb-4 px-2  bg-gray-40 z-[999]">
              <div className='flex items-center justify-between relative z-[99] flex-wrap gap-2'>
                <label htmlFor='select-all' className='flex items-center text-lg font-[500] gap-2.5'>
                  <input
                    id='select-all'
                    name='select-all'
                    type="checkbox"
                    className='w-4 h-4 text-indigo bg-white border-gray-200 rounded focus:ring-blue-500  focus:ring-2 mr-2'
                    checked={isAllSelected}
                    ref={el => el && (el.indeterminate = isIndeterminate)}
                    onChange={handleSelectAll}
                  />
                  Na odoslanie
                </label>

                <div className='flex items-center gap-6'>
                  <div className='relative w-[210px] rounded-lg shadow-xl4'>
                    <Input className=' !mb-0  max-w-[210px]  py-2.5 px-4 !rounded-lg text-xs w-full !bg-white !border-none !placeholder:text-gray-90 [box-shadow:0px_1px_4px_0px_rgba(0,_0,_0,_0.15)_inset]' placeholder='Hľadať klienta . . .' value={searchClient} onChange={(e) => setSearchClient(e.target.value)} />
                    <div className='absolute right-2 top-[50%] translate-y-[-50%] bg-white px-1 '>
                      <Search />
                    </div>
                  </div>
                  <AnalyzePopOver active={true} onClick={handleDeactivate} />
                </div>
              </div>
            </div>
            <div className=' overflow-x-auto'>
              <table className="min-w-full  bg-gray-40">
                <thead>
                  <tr className="bg-gray-40 text-left">
                    <th className=" font-light text-xs p-2 w-[35px]"></th>
                    <th className=" font-light text-xs p-2 min-w-[150px]">Email klienta</th>
                    <th className=" font-light text-xs p-2 min-w-[120px]">Meno klienta</th>
                    <th className=" font-light text-xs p-2 min-w-[120px]">Dátum odoslania</th>
                    <th className=" font-light text-xs p-2 min-w-[100px]"></th>

                    {/* Add more table headers as needed */}
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((row) => (
                    <>
                      <tr key={row._id} className="bg-gray-40">
                        <td className=" px-2 py-4">
                          <div className="flex items-center">
                            <input type="checkbox" id={row._id} className="hidden-checkbox"
                              checked={selectedRows.includes(row._id)}
                              onChange={(e) => handleRowSelect(row._id, e.target.checked)}
                            />
                            <label for={row._id} className="styled-checkbox"></label>
                            <label for={row._id} className="ml-2 text-sm font-light flex items-center gap-2 cursor-pointer">   </label>

                          </div>
                        </td>
                        <td className=" text-xs px-2 py-4">{row.customerEmail}</td>
                        <td className=" text-xs px-2 py-4">{row.clientName}</td>
                        <td className=" text-xs px-2 py-4">{new Date(row.toShipDate).toLocaleDateString()}</td>
                        <td className=" text-xs px-2 py-4 flex items-center gap-2">
                          {
                            row.status === 'active' ? <div className='bg-green-300 w-2 h-2 rounded-full'></div> : <div className='bg-red w-2 h-2 rounded-full'></div>
                          }
                          {row.status}
                        </td>
                      </tr>
                      <tr>
                        <td colspan="5" className="p-0 py-2"> {/* Adjust the colspan as per your number of columns */}
                          <div className="h-[1px] w-full max-w-[94%] bg-[#E2E2E2] mx-auto"></div>
                        </td>
                      </tr>
                    </>
                  ))}
                </tbody>
              </table>
            </div>
            <div className='flex items-center justify-center gap-2 my-8'>
              <LeftArrow onClick={(e) => handleTaskPageChange(e, 'prev')} />
              <p className='text-xs font-medium'>{currentPage} z {totalPages} strán</p>
              <RightArrow onClick={(e) => handleTaskPageChange(e, 'next')} />
            </div>
          </div>

        </div>

        <div className='md:w-[40%] '>
          <div className='bg-gray-40 rounded-[20px] p-5 mb-5 overflow-y-auto h-[350px] relative'>
            <div className='flex items-center justify-between mb-6'>
              <h1 className='text-lg font-medium'>Všetci moji klienti</h1>
              <AnalyzePopOver onClick={exportToExcel} />
            </div>
            {allClients.map((item) => {
              return (
                <div key={item.id} className='mb-3'>
                  <div className='flex items-center justify-between'>
                    <p onClick={openModalClient} className='text-sm font-medium hover:text-[#6534ff] cursor-pointer'>{item.clientName}</p>
                    <AddNewClient isOpenClient={isOpenClient} closeModalClient={closeModalClient} />

                    <p className='text-sm font-medium'>{item.category}</p>
                  </div>
                  <div className='flex items-center justify-between  '>
                    <p className='text-xs font-normal text-gray-90'>{item.customerEmail}</p>
                    <p className='text-xs font-normal text-gray-90'>{item.desc}</p>
                  </div>
                </div>
              )
            })}
            <div className='flex items-center justify-center gap-2 my-4 absolute bottom-0 left-0 w-full'>
              <LeftArrow onClick={(e) => handleClientPageChange(e, 'prev')} />
              <p className='text-xs font-medium'>{clientCurrentPage} z {clientTotalPages} strán</p>
              <RightArrow onClick={(e) => handleClientPageChange(e, 'next')} />
            </div>
          </div>

          <div className='bg-gradient-to-r from-indigo to-cyan rounded-[20px]  py-6'>
            <div className='px-[46px]'>
              <p className='text-white mb-1'>Počet odoslaných mailov</p>
              <div className='flex items-center gap-4 text-white'><p className='text-[32px] font-semibold'>{graphData.count}</p> <p className='text-[19px]'>Mailov</p></div>
            </div>
            <SimpleBarChart data={graphData.data ?? []} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Analyze;


