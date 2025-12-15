import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUser } from '@/redux/userSlice'

const Login = () => {
  const initialFormdata = {
    email: "",
    password: "",
  }
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formdata, setFormdata] = useState(initialFormdata);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleLogIn = async (e) => {
    e.preventDefault()
    console.log(formdata)
    try {
      setLoading(true)
      const res = await axios.post(`http://localhost:8000/api/v1/user/login`, formdata, {
        headers: {
          "Content-Type": "application/json"
        }
      })
      if (res.data.success) {
        navigate('/')
        localStorage.setItem('accessToken', res.data.accessToken)
        dispatch(setUser(res.data.user))
        toast.success(res.data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex justify-center items-center min-h-screen bg-pink-100'>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formdata.email}
                onChange={handleChange}
                placeholder="me@example.com"
                required
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  placeholder="Enter a password"
                  value={formdata.password}
                  onChange={handleChange}
                  type={showPassword ? 'text' : 'password'}
                  required
                />
                {
                  showPassword ? <EyeOff className='w-5 h-5 absolute text-gray-700 right-5 bottom-2' onClick={() => setShowPassword(false)} /> : <Eye className='w-5 h-5 absolute text-gray-700 right-5 bottom-2' onClick={() => setShowPassword(true)} />
                }
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button onClick={handleLogIn} className="w-full cursor-pointer bg-pink-600 hover:bg-pink-500">
            {
              loading ? <Loader2 /> : 'Login'
            }
          </Button>
          <p className='text-gray-700'>Don't have an account? <Link className='hover:underline cursor-pointer text-pink-800' to={'/signup'}>SignUp</Link></p>
          {/* <Button variant="outline" className="w-full">
                        Login with Google
                    </Button> */}
        </CardFooter>
      </Card>
    </div>
  )
}

export default Login