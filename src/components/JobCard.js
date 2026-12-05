import {Link} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

const JobCard = ({job}) => (
  <li className="job-card">
    <Link to={`/jobs/${job.id}`} className="job-link">
      <div className="row">
        <img src={job.companyLogoUrl} alt="company logo" className="company-logo" />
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
        {job.packagePerAnnum && <p>{job.packagePerAnnum}</p>}
      </div>
      <hr />
      <h2>Description</h2>
      <p>{job.jobDescription}</p>
    </Link>
  </li>
)

export default JobCard
