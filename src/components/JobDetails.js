import {useState, useEffect, useCallback} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BiLinkExternal} from 'react-icons/bi'
import Header from './Header'
import Loader from './Loader'
import Failure from './Failure'

const JobDetails = () => {
  const {id} = useParams()
  const [status, setStatus] = useState('loading')
  const [job, setJob] = useState(null)
  const [similar, setSimilar] = useState([])

  const getJob = useCallback(async () => {
    setStatus('loading')
    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
      headers: {Authorization: `Bearer ${Cookies.get('jwt_token')}`},
    })
    if (response.ok) {
      const data = await response.json()
      const d = data.job_details
      setJob({
        title: d.title,
        rating: d.rating,
        location: d.location,
        employmentType: d.employment_type,
        packagePerAnnum: d.package_per_annum,
        description: d.job_description,
        logo: d.company_logo_url,
        website: d.company_website_url,
        skills: d.skills.map(s => ({name: s.name, imageUrl: s.image_url})),
        lifeDescription: d.life_at_company.description,
        lifeImage: d.life_at_company.image_url,
      })
      setSimilar(
        data.similar_jobs.map(j => ({
          id: j.id,
          title: j.title,
          rating: j.rating,
          location: j.location,
          employmentType: j.employment_type,
          description: j.job_description,
          logo: j.company_logo_url,
        })),
      )
      setStatus('success')
    } else {
      setStatus('failure')
    }
  }, [id])

  useEffect(() => {
    getJob()
  }, [getJob])

  const renderBody = () => {
    if (status === 'loading') return <Loader />
    if (status === 'failure') return <Failure onRetry={getJob} />
    return (
      <>
        <div className="job-card detail">
          <div className="row">
            <img src={job.logo} alt="job details company logo" className="company-logo" />
            <div>
              <h1>{job.title}</h1>
              <p className="rating">
                <AiFillStar color="#fbbf24" /> {job.rating}
              </p>
            </div>
          </div>
          <div className="row spread">
            <div className="row">
              <p className="meta">
                <MdLocationOn /> {job.location}
              </p>
              <p className="meta">
                <BsBriefcaseFill /> {job.employmentType}
              </p>
            </div>
            <p>{job.packagePerAnnum}</p>
          </div>
          <hr />
          <div className="row spread">
            <h2>Description</h2>
            <a href={job.website} target="_blank" rel="noreferrer">
              Visit <BiLinkExternal />
            </a>
          </div>
          <p>{job.description}</p>
          <h2>Skills</h2>
          <ul className="skills">
            {job.skills.map(s => (
              <li key={s.name} className="row">
                <img src={s.imageUrl} alt={s.name} />
                <p>{s.name}</p>
              </li>
            ))}
          </ul>
          <h2>Life at Company</h2>
          <div className="life">
            <p>{job.lifeDescription}</p>
            <img src={job.lifeImage} alt="life at company" />
          </div>
        </div>
        <h2 className="similar-title">Similar Jobs</h2>
        <ul className="similar-list">
          {similar.map(j => (
            <li key={j.id} className="job-card">
              <div className="row">
                <img src={j.logo} alt="similar job company logo" className="company-logo" />
                <div>
                  <h1>{j.title}</h1>
                  <p className="rating">
                    <AiFillStar color="#fbbf24" /> {j.rating}
                  </p>
                </div>
              </div>
              <h2>Description</h2>
              <p>{j.description}</p>
              <div className="row">
                <p className="meta">
                  <MdLocationOn /> {j.location}
                </p>
                <p className="meta">
                  <BsBriefcaseFill /> {j.employmentType}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </>
    )
  }

  return (
    <>
      <Header />
      <div className="details-page">{renderBody()}</div>
    </>
  )
}

export default JobDetails
