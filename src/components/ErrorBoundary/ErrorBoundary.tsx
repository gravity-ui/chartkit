import React from 'react';

import {i18n, translateChartKitError} from '../../i18n/errors';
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

type Translation = {
    error: ChartKitError | Error;
    t: ErrorsTranslate;
    translated: ChartKitError | Error;
};

class ErrorBoundaryComponent extends React.Component<BoundaryProps, State> {
    static getDerivedStateFromError(error: Error) {
        return {error};
    }

    state: State = {
        error: undefined,
    };

    // The error translated for the last rendered language, so `renderError` and `onError` get
    // the same error object.
    private translation?: Translation;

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
        const error = this.getTranslatedError();

        if (error) {
            this.props.onError?.({error});
        }
    }

    render() {
        const error = this.getTranslatedError();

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

    private getTranslatedError() {
        const {error} = this.state;
        const {t} = this.props;

        if (!error) {
            return undefined;
        }

        if (this.translation?.error !== error || this.translation.t !== t) {
            this.translation = {error, t, translated: translateChartKitError(error, t)};
        }

        return this.translation.translated;
    }
}

/**
 * Catches the errors of a chart and shows them in the language of the chart's React context:
 * the messages of ChartKit and its plugins are translated here, in one place.
 */
export function ErrorBoundary(props: Props) {
    const {t} = i18n.useTranslation();

    return <ErrorBoundaryComponent {...props} t={t} />;
}
