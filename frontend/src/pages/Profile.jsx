import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import profileLogo from '../assets/profile.png'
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
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '@/redux/userSlice'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import axios from 'axios'


const Profile = () => {

    const { user } = useSelector(store => store.user)
    const params = useParams();
    console.log(params)
    const userId = params.id;

    const [updateUser, setUpdateUser] = useState({
        firstName: user?.firstName,
        lastName: user?.lastName,
        email: user?.email,
        phoneNo: user?.phoneNo,
        address: user?.address,
        city: user?.city,
        zipCode: user?.zipCode,
        profilePic: user?.profilePic,
        role: user?.role
    })

    const [file, setFile] = useState(null)
    const [loader, setLoader] = useState(false)

    const dispatch = useDispatch()

    const handleChange = (e) => {
        setUpdateUser({ ...updateUser, [e.target.name]: e.target.value })
    }

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0]
        setFile(selectedFile)
        setUpdateUser({ ...updateUser, profilePic: URL.createObjectURL(selectedFile) }) //preview only
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const accessToken = localStorage.getItem('accessToken')
        console.log(accessToken)
        setLoader(true)
        try {
            // use FormData for text + file
            const formData = new FormData()
            formData.append("firstName", updateUser.firstName)
            formData.append("lastName", updateUser.lastName)
            formData.append("email", updateUser.email)
            formData.append("phoneNo", updateUser.phoneNo)
            formData.append("address", updateUser.address)
            formData.append("city", updateUser.city)
            formData.append("zipCode", updateUser.zipCode)
            formData.append("role", updateUser.role)

            if (file) {
                formData.append("file", file) // image file for backend multer
            }

            const res = await axios.put(`http://localhost:8000/api/v1/user/update/${userId}`, formData, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "multipart/form-data"
                }
            })

            if (res.data.success) {
                toast.success(res.data.message)
                dispatch(setUser(res.data.user))
            }
        } catch (error) {
            console.log(error);
            toast.error("Failed to update profile")
        } finally {
            setLoader(false)
        }
    }
    return (
        <div className='pt-20 min-h-screen bg-gray-100'>
            <Tabs defaultValue="profile">
                <TabsList>
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="orders">Orders</TabsTrigger>
                </TabsList>
                <TabsContent value="profile">
                    <div>
                        <div className='flex flex-col justify-center items-center bg-gray-100'>
                            <h1 className='font-bold mb-7 text-2xl text-gray-800'>Update Profile</h1>
                            <div className='w-full flex gap-10 justify-between items-start px-7 max-w-2xl'>
                                {/* profile picture */}
                                <div className='flex flex-col items-center'>
                                    <img src={updateUser?.profilePic || profileLogo} alt="profile" className='w-32 h-32 rounded-full 
          object-cover border-4 border-pink-800'/>
                                    <Label className='mt-4 cursor-pointer bg-pink-600 text-white px-4 py-2 rounded-
          hover:bg-pink-700'>Change Picture
                                        <input type="file" onChange={handleFileChange} accept='image/*' className='hidden' />
                                    </Label>
                                </div>
                                {/* profile form */}
                                <form onSubmit={handleSubmit} className='space-y-4 shadow-lg p-5 rounded-lg bg-white'>
                                    <div className='grid grid-cols-2 gap-4'>
                                        <div>
                                            <Label className='block text-sm font-medium'>First Name</Label>
                                            <Input type='text' placeholder='John' name="firstName"
                                                value={updateUser.firstName}
                                                onChange={handleChange}
                                                className='w-full border rounded-lg 
        px-3 py-2 mt-1'/>
                                        </div>
                                        <div>
                                            <Label className='block text-sm font-medium'>Last Name</Label>
                                            <Input type='text' placeholder='Doe' name="lastName"
                                                value={updateUser.lastName}
                                                onChange={handleChange} className='w-full border rounded-lg 
        px-3 py-2 mt-1'/>
                                        </div>
                                    </div>
                                    <div>
                                        <Label className='block text-sm font-medium'>Email</Label>
                                        <Input type='email' name="email"
                                            value={updateUser.email}
                                            onChange={handleChange}
                                            disabled className='w-full border 
      rounded-lg px-3 py-2 mt-1 bg-gray-100 cursor-not-allowed'/>
                                    </div>
                                    <div>
                                        <Label className='block text-sm font-medium'>Phone Number</Label>
                                        <Input
                                            type='text'
                                            name="phoneNo"
                                            value={updateUser.phoneNo}
                                            onChange={handleChange}
                                            placeholder="Enter your Contact No"
                                            className='w-full border rounded-lg px-3 py-2 mt-1'
                                        />
                                    </div>
                                    <div>
                                        <Label className='block text-sm font-medium'>Address</Label>
                                        <Input
                                            type='text'
                                            name="address"
                                            value={updateUser.address}
                                            onChange={handleChange}
                                            placeholder="Enter your address"
                                            className='w-full border rounded-lg px-3 py-2 mt-1'
                                        />
                                    </div>
                                    <div>
                                        <Label className='block text-sm font-medium'>City</Label>
                                        <Input
                                            type='text'
                                            name="city"
                                            value={updateUser.city}
                                            onChange={handleChange}
                                            placeholder="Enter your city"
                                            className='w-full border rounded-lg px-3 py-2 mt-1'
                                        />
                                    </div>
                                    <div>
                                        <Label className='block text-sm font-medium'>Zip Code</Label>
                                        <Input
                                            type='text'
                                            name="zipCode"
                                            value={updateUser.zipCode}
                                            onChange={handleChange}
                                            placeholder="Enter your Zipcode"
                                            className='w-full border rounded-lg px-3 py-2 mt-1'
                                        />
                                    </div>
                                    <Button type='submit' className='w-full mt-4 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 rounded-lg'>
                                        {loader ? <Loader2 /> : 'Update Profile'}
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="orders">
                    <Card>
                        <CardHeader>
                            <CardTitle>Password</CardTitle>
                            <CardDescription>
                                Change your password here. After saving, you&apos;ll be logged
                                out.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div className="grid gap-3">
                                <Label htmlFor="tabs-demo-current">Current password</Label>
                                <Input id="tabs-demo-current" type="password" />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="tabs-demo-new">New password</Label>
                                <Input id="tabs-demo-new" type="password" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button>Save password</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default Profile