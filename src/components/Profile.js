import {useState, useEffect, useCallback} from 'react'
import Cookies from 'js-cookie'
import Loader from './Loader'

const Profile = () => {
  const [status, setStatus] = useState('loading')
  const [profile, setProfile] = useState({})

  const getProfile = useCallback(async () => {
    setStatus('loading')
    const response = await fetch('https://apis.ccbp.in/profile', {
      headers: {Authorization: `Bearer ${Cookies.get('jwt_token')}`},
    })
    if (response.ok) {
      const data = await response.json()
      const p = data.profile_details
      setProfile({
        name: p.name,
        imageUrl: p.profile_image_url,
        bio: p.short_bio,
      })
      setStatus('success')
    } else {
      setStatus('failure')
    }
  }, [])

  useEffect(() => {
    getProfile()
  }, [getProfile])

  if (status === 'loading') return <Loader />
  if (status === 'failure') {
    return (
      <div className="center-view">
        <button type="button" className="primary-btn" onClick={getProfile}>
          Retry
        </button>
      </div>
    )
  }
  return (
    <div className="profile-card">
      <img src={profile.imageUrl} alt="profile" />
      <h1>{profile.name}</h1>
      <p>{profile.bio}</p>
    </div>
  )
}

export default Profile
