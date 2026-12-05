import {useState, useEffect, useCallback} from 'react'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Header from './Header'
import Profile from './Profile'
import JobCard from './JobCard'
import Loader from './Loader'
import Failure from './Failure'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const Jobs = () => {
  const [status, setStatus] = useState('loading')
  const [jobs, setJobs] = useState([])
  const [types, setTypes] = useState([])
  const [salary, setSalary] = useState('')
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')

  const getJobs = useCallback(async () => {
    setStatus('loading')
    const url = `https://apis.ccbp.in/jobs?employment_type=${types.join(
      ',',
    )}&minimum_package=${salary}&search=${search}`
    const response = await fetch(url, {
      headers: {Authorization: `Bearer ${Cookies.get('jwt_token')}`},
    })
    if (response.ok) {
      const data = await response.json()
      setJobs(
        data.jobs.map(j => ({
          id: j.id,
          title: j.title,
          rating: j.rating,
          location: j.location,
          employmentType: j.employment_type,
          packagePerAnnum: j.package_per_annum,
          jobDescription: j.job_description,
          companyLogoUrl: j.company_logo_url,
        })),
      )
      setStatus('success')
    } else {
      setStatus('failure')
    }
  }, [types, salary, search])

  useEffect(() => {
    getJobs()
  }, [getJobs])

  const onToggleType = id =>
    setTypes(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id],
    )

  const renderJobs = () => {
    if (status === 'loading') return <Loader />
    if (status === 'failure') return <Failure onRetry={getJobs} />
    if (jobs.length === 0) {
      return (
        <div className="center-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="failure-img"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }
    return (
      <ul className="jobs-list">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </ul>
    )
  }

  return (
    <>
      <Header />
      <div className="jobs-page">
        <aside className="sidebar">
          <Profile />
          <hr />
          <h1>Type of Employment</h1>
          <ul className="filter-list">
            {employmentTypesList.map(t => (
              <li key={t.employmentTypeId}>
                <input
                  type="checkbox"
                  id={t.employmentTypeId}
                  value={t.employmentTypeId}
                  onChange={() => onToggleType(t.employmentTypeId)}
                />
                <label htmlFor={t.employmentTypeId}>{t.label}</label>
              </li>
            ))}
          </ul>
          <hr />
          <h1>Salary Range</h1>
          <ul className="filter-list">
            {salaryRangesList.map(s => (
              <li key={s.salaryRangeId}>
                <input
                  type="radio"
                  name="salary"
                  id={s.salaryRangeId}
                  value={s.salaryRangeId}
                  onChange={() => setSalary(s.salaryRangeId)}
                />
                <label htmlFor={s.salaryRangeId}>{s.label}</label>
              </li>
            ))}
          </ul>
        </aside>
        <main className="jobs-main">
          <div className="search-box">
            <input
              type="search"
              placeholder="Search"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && setSearch(input)}
            />
            <button
              type="button"
              data-testid="searchButton"
              aria-label="search"
              onClick={() => setSearch(input)}
            >
              <BsSearch />
            </button>
          </div>
          {renderJobs()}
        </main>
      </div>
    </>
  )
}

export default Jobs
