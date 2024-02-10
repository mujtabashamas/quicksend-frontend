import { axiosPublic, axiosPrivate } from "../utils";
import { toast } from 'react-toastify';

export const updateUserProfile = async (data) => {
    try {
        const res = await axiosPrivate.put('auth/profile', data);
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        toast.success(res.data.message);

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const updateUserPassword = async (data) => {
    try {
        const res = await axiosPrivate.put('auth/password', data);
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        toast.success(res.data.message);

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const addSupport = async (data) => {
    try {
        const res = await axiosPrivate.post('workspace/support', data);
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        toast.success(res.data.message);

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const getWorkspaceUsers = async () => {
    try {
        const res = await axiosPrivate.get('workspace/users');
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const addUsersToWorkspace = async (data) => {
    try {
        const res = await axiosPrivate.post('workspace/users', data);
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        toast.success(res.data.message);

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const removeUserFromWorkspace = async (user) => {
    try {
        const { _id } = user;
        const res = await axiosPrivate.delete('workspace/users/' + _id);
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        toast.success(res.data.message);

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const getSenderEmails = async () => {
    try {
        const res = await axiosPrivate.get('workspace/sender-email');
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        
        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const removeSenderEmail = async (senderEmail) => {
    try {
        const { _id } = senderEmail;
        const res = await axiosPrivate.delete('workspace/sender-email/' + _id);
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        toast.success(res.data.message);

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const addorEditCategory = async (data) => {
    try {
        const res = await axiosPrivate.post('workspace/category', data);
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        toast.success(res.data.message);

        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}

export const getCategories = async () => {
    try {
        const res = await axiosPrivate.get('workspace/category');
        if (!res.data.result) {
            if (res.data.message) {
                toast.error(res.data.message);
            }
            return res.data.message;
        }
        
        return res.data.result;
    } catch (error) {
        console.log(error);
        if (error?.response?.data?.message) {
            toast.error(error.response.data.message);
        }
        return error.response.data.error;
    }
}