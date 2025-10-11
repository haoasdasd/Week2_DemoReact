type Props = {
    isLoading: boolean;
    isError: boolean;
    error?: unknown;    
};

export default function LoadingState({isLoading, isError, error}: Props) {
    if (isLoading) return <p className="text-gray-500"> Tải dữ liệu </p>
    if (isError) {
        return (
            <p className="text-red-500">
                Lỗi: {(error as Error)?.message || "Không thể tải dữ liệu"}
            </p>
        );
        return null;
    }
}