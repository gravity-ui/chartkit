import React from 'react';

import {i18n} from '../../i18n/errors';
import type {ErrorsTranslate} from '../../i18n/errors';
import type {ChartKitError} from '../../libs';
import {CHARTKIT_ERROR_CODE} from '../../libs';
import type {ChartKitOnError, ChartKitProps, ChartKitType, RenderError} from '../../types';
import {getErrorMessage} from '../../utils/getErrorMessage';

type Props = {
    children: React.ReactNode;
    onError?: ChartKitOnError;
    data: ChartKitProps<ChartKitType>['data'];
    renderError?: RenderError;
};

type BoundaryProps = Props & {
    /** `t` of the `ChartKitErrors` keyset in the language of the chart. */
    t: ErrorsTranslate;
};

type State = {
    error?: ChartKitError | Error;
};

class ErrorBoundaryComponent extends React.Component<BoundaryProps, State> {
    static getDerivedStateFromError(error: Error) {
        return {error};
    }

    state: State = {
        error: undefined,
    };

    componentDidUpdate(prevProps: Readonly<BoundaryProps>) {
        if (prevProps.data !== this.props.data) {
            const {error} = this.state;
            if (
                error &&
                'code' in error &&
                [CHARTKIT_ERROR_CODE.NO_DATA, CHARTKIT_ERROR_CODE.INVALID_DATA].includes(
                    String(error.code),
                )
            ) {
                this.resetError();
            }
        }
    }

    componentDidCatch() {
        const {error} = this.state;

        if (error) {
            this.props.onError?.({error});
        }
    }

    render() {
        const {error} = this.state;

        if (error) {
            const message = getErrorMessage(error, this.props.t);

            if (this.props.renderError) {
                return this.props.renderError({
                    error,
                    message,
                    resetError: this.resetError,
                });
            }

            return <div>{message}</div>;
        }

        return this.props.children;
    }

    resetError = () => {
        if (this.state.error) {
            this.setState({error: undefined});
        }
    };
}

/**
 * Catches the errors of a chart and shows their messages. An error without a message and a code gets
 * a fallback text in the language of the chart: a class cannot call the hook that gives it.
 */
export function ErrorBoundary(props: Props) {
    const {t} = i18n.useTranslation();

    return <ErrorBoundaryComponent {...props} t={t} />;
}
