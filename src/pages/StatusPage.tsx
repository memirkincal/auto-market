
import { Link, useParams } from "react-router-dom";
import "./StatusPage.css";

const STATUS_MESSAGES: Record<string, string> = {
    // 2xx Success - Green
    "200": "OK - Operation Successful",
    "201": "Created - Resource Created",
    "204": "No Content - Request Processed",

    // 3xx Redirection - Blue
    "301": "Moved Permanently",
    "302": "Found - Redirecting",
    "304": "Not Modified",

    // 4xx Client Error - Red
    "400": "Bad Request - Invalid Syntax",
    "401": "Unauthorized - Authentication Required",
    "403": "Forbidden - Access Denied",
    "404": "Not Found - Page Lost in Space",

    // 5xx Server Error - Orange
    "500": "Internal Server Error - System Malfunction",
    "502": "Bad Gateway - Invalid Response",
    "503": "Service Unavailable - Maintenance Mode",
    "504": "Gateway Timeout - Server Unreachable",
};

const StatusPage = ({ code: propCode }: { code?: string }) => {
    const { code: paramCode } = useParams();
    const code = propCode || paramCode || "404";
    const message = STATUS_MESSAGES[code] || "Unknown Error";

    return (
        <div className={`status-page-body status-${code}`}>
            <div className="status-page-bg"></div>

            <div className="status-code-container">
                <h1 className="glitch-text" data-text={code}>
                    {code}
                </h1>
            </div>

            <div className="status-page-container">
                <h2>{message}</h2>
            </div>

            <Link to="/" className="home-link">
                Ana Sayfaya Dön
            </Link>
        </div>
    );
};

export default StatusPage;
