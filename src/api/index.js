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
        return error.response.data.result;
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
        return error.response.data.result;
    }
}

// Support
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
        return error.response.data.result;
    }
}

// Workspace Users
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
        return error.response.data.result;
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
        return error.response.data.result;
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
        return error.response.data.result;
    }
}

// Sender Email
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
        return error.response.data.result;
    }
}

export const addSenderEmail = async (data) => {
    try {
        const res = await axiosPrivate.post('workspace/sender-email', data);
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
        return error.response.data.result;
    }
}

export const verifySenderEmailApproval = async (data) => {
    try {
        const res = await axiosPrivate.post(`workspace/verify-email`, data);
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
        return error.response.data.result;
    }
}

export const verifySenderEmailDomain = async (data) => {
    const { id } = data;
    try {
        const res = await axiosPrivate.post(`workspace/sender-email/verify/${id}`);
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
        return error.response.data.result;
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
        return error.response.data.result;
    }
}

// Category
export const addCategory = async (data) => {
    const { name, senderEmail } = data;
    try {
        const res = await axiosPrivate.post('workspace/category', {
            name: name,
            senderEmail: senderEmail,
        });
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
        return error.response.data.result;
    }
}

export const editCategory = async (data) => {
    const { categoryId, name, senderEmail } = data;
    try {
        const res = await axiosPrivate.put(`workspace/category/${categoryId}`, {
            name: name,
            senderEmail: senderEmail,
        });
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
        return error.response.data.result;
    }
}

export const deleteCategory = async (data) => {
    const { categoryId } = data;
    try {
        const res = await axiosPrivate.delete(`workspace/category/${categoryId}`);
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
        return error.response.data.result;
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
        return error.response.data.result;
    }
}

// Email Strategy
export const getEmailStrategies = async () => {
    try {
        const res = await axiosPrivate.get('/strategy');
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
            // toast.error(error.response.data.message);
            toast.error('No strategy found');
        }
        return error.response.data.result;
    }
}

export const addEmailStrategy = async (data) => {
    try {
        const res = await axiosPrivate.post('/strategy', data);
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
        return error.response.data.result;
    }
}

export const editEmailStrategy = async (data) => {
    const { strategyId, name, category } = data;
    try {
        const res = await axiosPrivate.put(`/strategy/${strategyId}`, {
            name: name,
            category: category,
        });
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
        return error.response.data.result;
    }
} 

export const deleteEmailStrategy = async (data) => {
    const { strategyId } = data;
    try {
        const res = await axiosPrivate.delete(`/strategy/${strategyId}`);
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
        return error.response.data.result;
    }
}

export const getEmailStrategy = async (data) => {
    const { strategyId } = data;
    try {
        const res = await axiosPrivate.get('/strategy/' + strategyId);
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
            // toast.error(error.response.data.message);
            toast.error('No strategy found');
        }
        return error.response.data.result;
    }
}

// Emails
export const getEmail = async (data) => {
    const { id } = data;
    try {
        const res = await axiosPrivate.get('/strategy/emails/' + id);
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
            // toast.error(error.response.data.message);
            toast.error('No email found');
        }
        return error.response.data.result;
    }
}

export const addEmailToStrategy = async (data) => {
    try {
        const res = await axiosPrivate.post('/strategy/emails', data);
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
        return error.response.data.result;
    }
}

export const editStrategyEmail = async (data) => {
    const { id } = data;
    try {
        const res = await axiosPrivate.put(`/strategy/emails/${id}`, data);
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
        return error.response.data.result;
    }
}

export const removeEmailFromStrategy = async (data) => {
    const { _id } = data;
    try {
        const { _id } = data;
        const res = await axiosPrivate.delete('/strategy/emails/' + _id);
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
        return error.response.data.result;
    }
}

export const startEmailStrategy = async (data) => {
    const { id } = data;
    try {
        const res = await axiosPrivate.post(`/strategy/start/${id}`);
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
        return error.response.data.result;
    }
}

// Analytics
export const getEmailStrategyAnalytics = async (data) => {
    const { category, strategy, client, page, limit } = data;
    try {
        const res = await axiosPrivate.get(`/analytics`, {
            params: {
                page: page,
                limit: limit,
                category: category,
                strategy: strategy,
                client: client,
            }
        });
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
            // toast.error(error.response.data.message);
            toast.error('No analytics found');
        }
        return error.response.data.result;
    }
}

export const deactivateTasks = async (taskIds) => {
    try {
        const res = await axiosPrivate.put(`/analytics/deactivate`, {
            taskIds: taskIds
        });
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
        return error.response.data.result;
    }
}

export const getEmailStrategyClients = async (data) => {
    const { page, limit } = data;
    try {
        const res = await axiosPrivate.get('/analytics/clients', {
            params: {
                page: page,
                limit: limit,
            }
        });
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
            // toast.error(error.response.data.message);
            toast.error('No clients found');
        }
        return error.response.data.result;
    }
}